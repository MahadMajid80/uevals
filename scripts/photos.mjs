import sharp from "sharp";
const U="/mnt/user-data/uploads/";
const map={hero:"a890f29d",skyline:"e10aafde",tower:"e5bf27c2",townhouses:"d52037e6",aerial:"1a2d15dc",walkup:"82d92e33",balconies:"700e077c",inspector:"9bf35166",desk:"c8bbbcf8"};
for (const [n,id] of Object.entries(map)) {
  for (const w of [2000,1200,640]) {
    await sharp(U+id+"-image.jpg").rotate().resize({width:w,withoutEnlargement:true}).webp({quality:w>1500?70:74}).toFile(`public/images/photos/${n}-${w}.webp`);
  }
  const m=await sharp(U+id+"-image.jpg").metadata(); console.log(n,m.width,m.height);
}
