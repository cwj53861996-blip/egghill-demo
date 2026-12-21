(function () {
  'use strict';
  var $ = function (selector, scope) { return (scope || document).querySelector(selector); };
  var $$ = function (selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); };

  var modalLayer = $('#modalLayer');
  var stageMessage = $('#stageMessage');
  var creationForm = $('#creationForm');
  var modalFooter = $('#modalFooter');
  var successState = $('#successState');
  var stepButtons = $$('.step-button');
  var panels = $$('.step-panel');
  var nextButton = $('#nextStep');
  var prevButton = $('#prevStep');
  var nameInput = $('#nameInput');
  var personaInput = $('#personaInput');
  var worldNameInput = $('#worldNameInput');
  var worldRulesInput = $('#worldRulesInput');
  var agreementCheck = $('#agreementCheck');
  var formError = $('#formError');
  var draftStatus = $('#draftStatus');
  var draftStatusText = $('#draftStatusText');
  var currentStep = 0;
  var totalSteps = 3;
  var STORE = window.EgghillHumans || null;
  var editId = null;
  try { editId = new URLSearchParams(window.location.search).get('edit'); } catch (error) {}
  var editingHuman = editId && STORE ? STORE.get(editId) : null;
  var isEditing = Boolean(editingHuman);
  var DRAFT_KEY = 'egghill-digital-human-draft-v2';
  var draftTimer = null;
  var saveInProgress = false;
  var avatarSamples = [
    '/home-content/assets/avatar-girl.png',
    '/home-content/assets/avatar-girl2.png',
    '/home-content/assets/avatar-account.png'
  ];
  var DEFAULT_AVATAR = '/home-content/assets/digital-human-placeholder.svg';
  var avatarIndex = -1;
  var selectedStyle = '阳光元气';
  var selectedTraits = ['好奇', '温暖'];
  var selectedGender = '其他';
  var selectedWorldType = '现实世界';

  function draftStorageKey() {
    return isEditing ? DRAFT_KEY + '-edit-' + editingHuman.id : DRAFT_KEY;
  }

  function updateSuccessPreview() {
    var name = nameInput.value.trim() || '未命名数字人';
    var meta = selectedStyle + ' · ' + selectedWorldType;
    var traits = selectedTraits.length ? selectedTraits.join(' · ') : '等待补充性格标签';
    $('#successName').textContent = name;
    $('#successTitle').textContent = name;
    $('#successMeta').textContent = meta;
    $('#successTraits').textContent = traits;
    $('#successAvatar').src = $('#avatarPreview').getAttribute('src') || DEFAULT_AVATAR;
  }

  function setDraftStatus(text, state) {
    if (!draftStatusText) return;
    draftStatusText.textContent = text;
    draftStatus.dataset.state = state || 'idle';
  }

  function compactDraftImage(src, limit) {
    if (typeof src !== 'string') return '';
    if (src.indexOf('data:image/') === 0 && src.length > limit) return '';
    return src;
  }

  function compressDataImage(src, maxSide, quality) {
    if (typeof src !== 'string' || src.indexOf('data:image/') !== 0) return Promise.resolve(src || '');
    if (src.length < 180000) return Promise.resolve(src);
    return new Promise(function (resolve) {
      var image = new Image();
      image.onload = function () {
        try {
          var scale = Math.min(1, maxSide / Math.max(image.naturalWidth || image.width, image.naturalHeight || image.height));
          var canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round((image.naturalWidth || image.width) * scale));
          canvas.height = Math.max(1, Math.round((image.naturalHeight || image.height) * scale));
          var context = canvas.getContext('2d');
          context.fillStyle = '#151716';
          context.fillRect(0, 0, canvas.width, canvas.height);
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          var compressed = canvas.toDataURL('image/jpeg', quality || .82);
          resolve(compressed && compressed.length < src.length ? compressed : src);
        } catch (error) {
          resolve(src);
        }
      };
      image.onerror = function () { resolve(src); };
      image.src = src;
    });
  }

  function collectDraft(includeFullImages) {
    var avatarSrc = $('#avatarPreview').getAttribute('src') || DEFAULT_AVATAR;
    var threeViewSrc = $('#threeViewPreview').hidden ? '' : ($('#threeViewPreview').getAttribute('src') || '');
    return {
      name: nameInput.value,
      bio: $('#bioInput').value,
      style: selectedStyle,
      gender: selectedGender,
      customGender: $('#genderCustom').value,
      traits: selectedTraits.slice(),
      persona: personaInput.value,
      skill: $('#skillInput').value,
      preferences: $('#preferencesInput').value,
      taboos: $('#taboosInput').value,
      expression: $('#expressionInput').value,
      worldType: selectedWorldType,
      worldTime: $('#worldTimeInput').value,
      worldPlace: $('#worldPlaceInput').value,
      worldName: worldNameInput.value,
      worldRules: worldRulesInput.value,
      worldCulture: $('#worldCultureInput').value,
      worldTone: $('#worldToneInput').value,
      avatar: includeFullImages ? avatarSrc : compactDraftImage(avatarSrc, 220000),
      threeView: includeFullImages ? threeViewSrc : compactDraftImage(threeViewSrc, 420000),
      agreement: agreementCheck.checked,
      step: currentStep
    };
  }

  function saveDraft(manual) {
    window.clearTimeout(draftTimer);
    try {
      window.localStorage.setItem(draftStorageKey(), JSON.stringify(collectDraft()));
      setDraftStatus(manual ? '草稿已保存' : '已自动保存草稿', 'saved');
    } catch (error) {
      setDraftStatus('草稿保存失败，请重试', 'error');
    }
  }

  function scheduleDraftSave() {
    setDraftStatus('正在保存草稿...', 'saving');
    window.clearTimeout(draftTimer);
    draftTimer = window.setTimeout(function () { saveDraft(false); }, 550);
  }

  function restoreDraft() {
    var raw = null;
    var fromRecord = false;
    try { raw = window.localStorage.getItem(draftStorageKey()); } catch (error) {}
    var saved;
    try { saved = JSON.parse(raw || 'null'); } catch (error) { saved = null; }
    if ((!saved || typeof saved !== 'object') && isEditing) {
      saved = Object.assign({}, editingHuman, { step: 0 });
      fromRecord = true;
    }
    if (!saved || typeof saved !== 'object') return false;
    var fieldMap = [
      [nameInput, 'name'], [$('#bioInput'), 'bio'], [$('#personaInput'), 'persona'],
      [$('#skillInput'), 'skill'], [$('#preferencesInput'), 'preferences'], [$('#taboosInput'), 'taboos'],
      [$('#expressionInput'), 'expression'], [$('#worldTimeInput'), 'worldTime'], [$('#worldPlaceInput'), 'worldPlace'],
      [worldNameInput, 'worldName'], [worldRulesInput, 'worldRules'], [$('#worldCultureInput'), 'worldCulture'],
      [$('#worldToneInput'), 'worldTone']
    ];
    fieldMap.forEach(function (entry) {
      if (typeof saved[entry[1]] === 'string') entry[0].value = saved[entry[1]];
    });
    selectedStyle = saved.style || selectedStyle;
    $$('.choice-chip[data-style]').forEach(function (item) { item.classList.toggle('selected', item.dataset.style === selectedStyle); });
    selectedTraits = Array.isArray(saved.traits) ? saved.traits.slice() : selectedTraits;
    $$('.trait-chip').forEach(function (item) { item.classList.toggle('selected', selectedTraits.indexOf(item.dataset.trait) !== -1); });
    selectGender(typeof saved.gender === 'string' ? saved.gender : '其他');
    $('#genderCustom').value = typeof saved.customGender === 'string' ? saved.customGender : '';
    selectWorldType(saved.worldType === '自定义世界' ? '自定义世界' : '现实世界');
    agreementCheck.checked = Boolean(saved.agreement) || isEditing;
    if (typeof saved.avatar === 'string' && saved.avatar) setAvatar(saved.avatar, saved.avatar !== DEFAULT_AVATAR);
    else setAvatar(DEFAULT_AVATAR, false);
    if (typeof saved.threeView === 'string' && saved.threeView) setThreeView(saved.threeView);
    else clearThreeView();
    setStep(Number.isFinite(Number(saved.step)) ? Number(saved.step) : 0);
    setDraftStatus(fromRecord ? '已载入现有资料，修改会自动保存为草稿' : '已恢复上次保存的草稿', 'saved');
    return true;
  }

  function setStep(index) {
    currentStep = Math.max(0, Math.min(totalSteps - 1, index));
    stepButtons.forEach(function (button) {
      var active = Number(button.dataset.step) === currentStep;
      button.classList.toggle('active', active);
      if (active) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    panels.forEach(function (panel) {
      var active = Number(panel.dataset.panel) === currentStep;
      panel.hidden = !active;
      panel.classList.toggle('active', active);
    });
    $('#progressLabel').textContent = '0' + (currentStep + 1);
    $('#progressBar').style.width = ((currentStep + 1) / totalSteps * 100) + '%';
    prevButton.disabled = currentStep === 0;
    nextButton.innerHTML = currentStep === totalSteps - 1 ? (isEditing ? '保存修改 <span>→</span>' : '完成创建 <span>→</span>') : '继续 <span>→</span>';
    if (formError) formError.hidden = true;
    updateSuccessPreview();
  }

  function setAvatar(src, ready) {
    $('#avatarPreview').src = src;
    $('#avatarFrame').classList.toggle('is-placeholder', !ready);
    $('#avatarStatusText').textContent = ready ? '形象已就绪' : '等待上传形象';
    $('.avatar-status').classList.toggle('is-waiting', !ready);
    updateSuccessPreview();
  }

  function clearThreeView() {
    var preview = $('#threeViewPreview');
    preview.hidden = true;
    preview.removeAttribute('src');
    $('#threeViewFrame').classList.add('is-empty');
    $('#threeViewEmpty').hidden = false;
    $('#removeThreeView').hidden = true;
    $('#threeViewInput').value = '';
  }

  function setThreeView(src) {
    var preview = $('#threeViewPreview');
    preview.src = src;
    preview.hidden = false;
    $('#threeViewFrame').classList.remove('is-empty');
    $('#threeViewEmpty').hidden = true;
    $('#removeThreeView').hidden = false;
  }

  function selectGender(gender) {
    selectedGender = gender;
    $$('.choice-chip', $('#genderChoices')).forEach(function (item) {
      var active = item.dataset.gender === gender;
      item.classList.toggle('selected', active);
      item.setAttribute('aria-pressed', String(active));
    });
    $('#genderCustom').hidden = gender !== '其他';
    if (gender !== '其他') $('#genderCustom').value = '';
    updateSuccessPreview();
  }

  function selectWorldType(type) {
    selectedWorldType = type;
    $$('.world-type-card', $('#worldTypeChoices')).forEach(function (item) {
      var active = item.dataset.worldType === type;
      item.classList.toggle('selected', active);
      item.setAttribute('aria-pressed', String(active));
    });
    $('#customWorldFields').hidden = type !== '自定义世界';
    updateSuccessPreview();
  }

  function showError(message, target) {
    formError.textContent = message;
    formError.hidden = false;
    $$('.invalid').forEach(function (item) { item.classList.remove('invalid'); });
    if (target) {
      target.classList.add('invalid');
      target.focus();
    }
  }

  function clearFieldError(input) {
    if (input) input.classList.remove('invalid');
    if (formError) formError.hidden = true;
  }

  function closeModal() {
    modalLayer.hidden = true;
    stageMessage.hidden = false;
  }

  function openModal() {
    modalLayer.hidden = false;
    stageMessage.hidden = true;
    if (!creationForm.hidden) window.setTimeout(function () { nameInput.focus(); }, 80);
  }

  stepButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      setStep(Number(button.dataset.step));
      scheduleDraftSave();
    });
  });

  $('#styleChoices').addEventListener('click', function (event) {
    var chip = event.target.closest('[data-style]');
    if (!chip) return;
    selectedStyle = chip.dataset.style;
    $$('.choice-chip', this).forEach(function (item) { item.classList.toggle('selected', item === chip); });
    updateSuccessPreview();
    scheduleDraftSave();
  });

  $('#traitCloud').addEventListener('click', function (event) {
    var chip = event.target.closest('[data-trait]');
    if (!chip) return;
    var trait = chip.dataset.trait;
    var next = chip.classList.toggle('selected');
    if (next) {
      if (selectedTraits.indexOf(trait) === -1) selectedTraits.push(trait);
    } else {
      selectedTraits = selectedTraits.filter(function (item) { return item !== trait; });
    }
    updateSuccessPreview();
    scheduleDraftSave();
  });

  $('#genderChoices').addEventListener('click', function (event) {
    var chip = event.target.closest('[data-gender]');
    if (!chip) return;
    selectGender(chip.dataset.gender);
    scheduleDraftSave();
  });

  $('#worldTypeChoices').addEventListener('click', function (event) {
    var card = event.target.closest('[data-world-type]');
    if (!card) return;
    selectWorldType(card.dataset.worldType);
    scheduleDraftSave();
  });

  nameInput.addEventListener('input', function () { clearFieldError(this); updateSuccessPreview(); scheduleDraftSave(); });
  $('#bioInput').addEventListener('input', scheduleDraftSave);
  $('#expressionInput').addEventListener('input', scheduleDraftSave);
  $('#skillInput').addEventListener('input', scheduleDraftSave);
  $('#preferencesInput').addEventListener('input', scheduleDraftSave);
  $('#taboosInput').addEventListener('input', scheduleDraftSave);
  $('#genderCustom').addEventListener('input', scheduleDraftSave);
  $('#worldTimeInput').addEventListener('input', scheduleDraftSave);
  $('#worldPlaceInput').addEventListener('input', scheduleDraftSave);
  $('#worldCultureInput').addEventListener('input', scheduleDraftSave);
  $('#worldToneInput').addEventListener('input', scheduleDraftSave);
  personaInput.addEventListener('input', function () { clearFieldError(this); scheduleDraftSave(); });
  worldNameInput.addEventListener('input', function () { clearFieldError(this); scheduleDraftSave(); });
  worldRulesInput.addEventListener('input', function () { clearFieldError(this); scheduleDraftSave(); });
  agreementCheck.addEventListener('change', function () { if (this.checked) clearFieldError(this); });

  $('#uploadAvatar').addEventListener('click', function () { $('#avatarInput').click(); });
  $('#avatarInput').addEventListener('change', function () {
    var file = this.files && this.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () { compressDataImage(reader.result, 640, .84).then(function (src) { setAvatar(src, true); }); };
    reader.readAsDataURL(file);
  });
  $('#cycleAvatar').addEventListener('click', function () {
    avatarIndex = (avatarIndex + 1) % avatarSamples.length;
    setAvatar(avatarSamples[avatarIndex], true);
  });

  $('#uploadThreeView').addEventListener('click', function () { $('#threeViewInput').click(); });
  $('#threeViewInput').addEventListener('change', function () {
    var file = this.files && this.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () { compressDataImage(reader.result, 1200, .82).then(function (src) { setThreeView(src); }); };
    reader.readAsDataURL(file);
  });
  $('#removeThreeView').addEventListener('click', clearThreeView);
  $('#saveDraft').addEventListener('click', function () { saveDraft(true); });

  prevButton.addEventListener('click', function () {
    if (currentStep > 0) {
      setStep(currentStep - 1);
      scheduleDraftSave();
    }
  });

  nextButton.addEventListener('click', function () {
    if (currentStep < totalSteps - 1) {
      setStep(currentStep + 1);
      scheduleDraftSave();
      return;
    }
    if (selectedWorldType === '自定义世界' && !worldNameInput.value.trim()) {
      setStep(0);
      showError('请先补全“自定义世界”中的世界名称', worldNameInput);
      return;
    }
    if (selectedWorldType === '自定义世界' && !worldRulesInput.value.trim()) {
      setStep(0);
      showError('请先补全“自定义世界”中的核心规则', worldRulesInput);
      return;
    }
    if (!nameInput.value.trim()) {
      setStep(1);
      showError('请先补全“姓名”中的必填项', nameInput);
      return;
    }
    if (!personaInput.value.trim()) {
      setStep(2);
      showError('请先补全“数字人设定”中的必填项', personaInput);
      return;
    }
    if (!agreementCheck.checked) {
      setStep(2);
      formError.textContent = '请先阅读并勾选《数字人与肖像使用许可协议》';
      formError.hidden = false;
      agreementCheck.focus();
      return;
    }
    if (saveInProgress) return;
    saveInProgress = true;
    var previousButtonHtml = nextButton.innerHTML;
    nextButton.disabled = true;
    nextButton.textContent = '正在压缩并保存…';
    clearFieldError();
    updateSuccessPreview();
    var recordInput = collectDraft(true);
    Promise.all([
      compressDataImage(recordInput.avatar, 640, .84),
      compressDataImage(recordInput.threeView, 1200, .82)
    ]).then(function (images) {
      recordInput.avatar = images[0] || DEFAULT_AVATAR;
      recordInput.threeView = images[1] || '';
      recordInput.portrait = /^\/home-content\/assets\/(?:avatar-(?:girl|girl2|account)\.png|digital-human-placeholder\.svg)$/i.test(recordInput.avatar) ? '' : recordInput.avatar;
      var savedRecord = STORE ? (isEditing ? STORE.update(editingHuman.id, recordInput) : STORE.create(recordInput)) : null;
      if (!savedRecord) {
        try { window.localStorage.removeItem(draftStorageKey()); } catch (error) {}
        savedRecord = STORE ? (isEditing ? STORE.update(editingHuman.id, recordInput) : STORE.create(recordInput)) : null;
      }
      if (!savedRecord) throw new Error('storage');
      if (isEditing) editingHuman = savedRecord;
      try { window.localStorage.removeItem(draftStorageKey()); } catch (error) {}
      creationForm.hidden = true;
      modalFooter.hidden = true;
      successState.hidden = false;
      $('#modalTitle').textContent = isEditing ? '修改已保存' : '创建成功';
      $('#successSuffix').textContent = isEditing ? ' 的资料已更新' : ' 已经准备好了';
      $('#successIntro').textContent = isEditing ? '最新设定已保存在这台设备上，角色卡与专属工作台会同步显示新资料。' : '你的新数字人已加入 EGGHILL。现在可以带它写词、演唱，或放进你的第一支作品。';
      $('#successFinish').innerHTML = isEditing ? '完成，返回数字人列表 <span>→</span>' : '完成，查看我的数字人 <span>→</span>';
      $('#createAnother').hidden = isEditing;
      updateSuccessPreview();
    }).catch(function () {
      formError.textContent = '图片已压缩，但浏览器本地空间仍不足，请清理旧草稿或站点存储后重试';
      formError.hidden = false;
    }).then(function () {
      saveInProgress = false;
      nextButton.disabled = false;
      nextButton.innerHTML = previousButtonHtml;
    });
  });

  function resetForm() {
    successState.hidden = true;
    creationForm.hidden = false;
    modalFooter.hidden = false;
    $('#modalTitle').textContent = '创建数字人';
    nameInput.value = '小芽';
    nameInput.placeholder = '例如：林夏';
    nameInput.classList.remove('invalid');
    $('#bioInput').value = '';
    $('#skillInput').value = '';
    $('#personaInput').value = '';
    $('#preferencesInput').value = '';
    $('#taboosInput').value = '';
    $('#expressionInput').value = '';
    $('#genderCustom').value = '';
    $('#worldTimeInput').value = '';
    $('#worldPlaceInput').value = '';
    $('#worldNameInput').value = '';
    $('#worldRulesInput').value = '';
    $('#worldCultureInput').value = '';
    $('#worldToneInput').value = '';
    agreementCheck.checked = false;
    selectedStyle = '阳光元气';
    selectedTraits = ['好奇', '温暖'];
    $$('.choice-chip[data-style]').forEach(function (item) { item.classList.toggle('selected', item.dataset.style === selectedStyle); });
    $$('.trait-chip').forEach(function (item) { item.classList.toggle('selected', selectedTraits.indexOf(item.dataset.trait) !== -1); });
    selectGender('其他');
    selectWorldType('现实世界');
    clearFieldError();
    formError.hidden = true;
    avatarIndex = -1;
    setAvatar(DEFAULT_AVATAR, false);
    clearThreeView();
    try { window.localStorage.removeItem(draftStorageKey()); } catch (error) {}
    setDraftStatus('内容会自动保存为草稿', 'idle');
    setStep(0);
  }

  $('#createAnother').addEventListener('click', resetForm);

  $('#closeStageMessage').addEventListener('click', function () {
    window.close();
    window.setTimeout(function () { window.location.href = '/homePage'; }, 120);
  });
  $('#closeModal').addEventListener('click', closeModal);
  $('#reopenModal').addEventListener('click', openModal);
  modalLayer.addEventListener('mousedown', function (event) {
    if (event.target === modalLayer) closeModal();
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !modalLayer.hidden) closeModal();
  });

  if (isEditing) {
    document.title = '编辑数字人 · Egghill';
    $('#modalTitle').textContent = '编辑数字人';
    $('#modeBadge').textContent = '正在编辑 · 自动保存';
    $('#createAnother').hidden = true;
  }
  setAvatar(DEFAULT_AVATAR, false);
  selectGender(selectedGender);
  selectWorldType(selectedWorldType);
  clearThreeView();
  if (!restoreDraft()) setStep(0);
})();
