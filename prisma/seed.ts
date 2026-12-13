import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
const BRANDS = [
  {slug:"capcut", name:"CapCut", color:"#000000", logoColor:"#FFFFFF", logo:null, keywords:['capcut', 'cap cut']},
  {slug:"netflix", name:"Netflix", color:"#E50914", logoColor:"#E50914", logo:null, keywords:['netflix']},
  {slug:"spotify", name:"Spotify", color:"#1DB954", logoColor:"#1DB954", logo:null, keywords:['spotify']},
  {slug:"canva", name:"Canva", color:"#8B3DFF", logoColor:"#8B3DFF", logo:null, keywords:['canva']},
  {slug:"youtube", name:"YouTube", color:"#FF0000", logoColor:"#FF0000", logo:null, keywords:['youtube']},
  {slug:"apple-music", name:"Apple Music", color:"#FA243C", logoColor:"#FA243C", logo:null, keywords:['apple music']},
  {slug:"alight-motion", name:"Alight Motion", color:"#00C2A8", logoColor:"#00C2A8", logo:null, keywords:['alight motion', 'alightmotion']},
  {slug:"disney", name:"Disney+", color:"#113CCF", logoColor:"#113CCF", logo:null, keywords:['disney']},
  {slug:"chatgpt", name:"ChatGPT", color:"#10A37F", logoColor:"#10A37F", logo:null, keywords:['chatgpt', 'openai']},
  {slug:"gemini", name:"Gemini", color:"#4285F4", logoColor:"#4285F4", logo:null, keywords:['gemini']},
  {slug:"claude", name:"Claude", color:"#D97757", logoColor:"#D97757", logo:null, keywords:['claude']},
  {slug:"perplexity", name:"Perplexity", color:"#22B8CF", logoColor:"#22B8CF", logo:null, keywords:['perplexity']},
  {slug:"viu", name:"Viu", color:"#FFD400", logoColor:"#FFD400", logo:null, keywords:['viu']},
  {slug:"vidio", name:"Vidio", color:"#E60012", logoColor:"#E60012", logo:null, keywords:['vidio']},
  {slug:"iqiyi", name:"iQIYI", color:"#00C1A6", logoColor:"#00C1A6", logo:null, keywords:['iqiyi']},
];
async function main(){ for(const b of BRANDS){ await db.brand.upsert({ where:{slug:b.slug}, update:{name:b.name,color:b.color,logoColor:b.logoColor,keywords:b.keywords}, create:b as any }); } }
main().finally(()=>db.$disconnect());
