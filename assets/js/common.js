/* 公共交互脚本与 mock 数据读取（原型自有） */
export async function loadMock(name) {
  const response = await fetch(`/mock/api/${name}.json`);
  if (!response.ok) throw new Error(`mock ${name} 加载失败: ${response.status}`);
  return response.json();
}

export function openDialog(dialogElement) {
  if (typeof dialogElement.showModal === "function") dialogElement.showModal();
  else dialogElement.setAttribute("open", "");
}

export function closeDialog(dialogElement) {
  if (typeof dialogElement.close === "function") dialogElement.close();
  else dialogElement.removeAttribute("open");
}
