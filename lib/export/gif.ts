export type GifExportOptions = {
  size: 512 | 720 | 1080;
  transparent: boolean;
  showFormula: boolean;
};

export async function exportGifTodo(_options: GifExportOptions) {
  throw new Error("GIF 导出将在第二阶段接入 canvas 帧捕获与 gif 编码。");
}
