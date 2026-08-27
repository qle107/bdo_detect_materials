
const DATA = window.BDO_DATA;
const STORAGE_KEY = "bdo-harmony-webapp-v1";
const LEARNED_ICON_KEY = "bdo-harmony-adaptive-icon-v3";
const allElixirs = Object.values(DATA.draughtGroups).flat();

const STORAGE_EXTRA_ITEMS = DATA.storageExtraItems || [];
const STORAGE_EXTRA_NAMES = STORAGE_EXTRA_ITEMS.map(x=>x.name);
const rawNames = [...new Set(
  Object.values(DATA.recipes).flat().map(([name])=>name)
    .concat(["Spellbound Catalyst","Blue Reagent"], STORAGE_EXTRA_NAMES)
)].sort();

const COMMON_RAW_BLOODS = new Set(["Lion Blood","Pig Blood","Fox Blood","Wolf Blood","Rhino Blood","Lizard Blood","Bear Blood","Deer Blood","Sheep Blood"]);
const ALCHEMY_INTERMEDIATES = new Set([
  "Clear Liquid Reagent","Pure Powder Reagent","Blue Reagent","Spellbound Catalyst",
  "Clown's Blood","Legendary Beast's Blood","Tyrant's Blood","Wise Man's Blood","Sinner's Blood",
  "Oil of Corruption","Oil of Fortitude","Oil of Regeneration","Oil of Storms","Oil of Tranquility"
]);
const STORAGE_GROUP_ORDER = ["Raw Materials","Alchemy Intermediates","Elixirs","Draughts"];
const ELIXIR_CATALOG = DATA.elixirCatalog || [];
const ELIXIR_CATALOG_BY_NAME = new Map(ELIXIR_CATALOG.map(x=>[x.name,x]));

const HARMONY_SPECIALS = [
  {id:"base-normal", name:"Harmony Draught", region:"Base", mode:"NORMAL", image:"assets/harmony-special/harmony.webp", tone:"base", basePrice:44100000},
  {id:"base-immortal", name:"Immortal: Harmony Draught", region:"Base", mode:"IMMORTAL", image:"assets/harmony-special/immortal-harmony.webp", tone:"base", basePrice:280000000},
  {id:"human-normal", name:"[Party] Harmony Draught – Human", region:"Human", mode:"NORMAL", image:"assets/harmony-special/human.webp", tone:"human", basePrice:40900000},
  {id:"human-immortal", name:"[Party] Immortal: Harmony Draught – Human", region:"Human", mode:"IMMORTAL", image:"assets/harmony-special/immortal-human.webp", tone:"human", basePrice:280000000},
  {id:"demihuman-normal", name:"[Party] Harmony Draught – Demihuman", region:"Demihuman", mode:"NORMAL", image:"assets/harmony-special/demihuman.webp", tone:"demihuman", basePrice:48800000},
  {id:"demihuman-immortal", name:"[Party] Immortal: Harmony Draught – Demihuman", region:"Demihuman", mode:"IMMORTAL", image:"assets/harmony-special/immortal-demihuman.webp", tone:"demihuman", basePrice:280000000},
  {id:"kamasylvia-normal", name:"[Party] Harmony Draught – Kamasylvia", region:"Kamasylvia", mode:"NORMAL", image:"assets/harmony-special/kamasylvia.webp", tone:"kamasylvia", basePrice:43400000},
  {id:"kamasylvia-immortal", name:"[Party] Immortal: Harmony Draught – Kamasylvia", region:"Kamasylvia", mode:"IMMORTAL", image:"assets/harmony-special/immortal-kamasylvia.webp", tone:"kamasylvia", basePrice:194000000},
  {id:"edania-normal", name:"[Party] Harmony Draught – Edania", region:"Edania", mode:"NORMAL", image:"assets/harmony-special/edania.webp", tone:"edania", basePrice:49900000},
  {id:"edania-immortal", name:"[Party] Immortal: Harmony Draught – Edania", region:"Edania", mode:"IMMORTAL", image:"assets/harmony-special/immortal-edania.webp", tone:"edania", basePrice:233000000}
];

const DRAUGHT_META = [
  {name:"Berserk Draught", image:"assets/draughts/berserk.webp", marketPrice:9350000, tone:"berserk"},
  {name:"Potential Draught", image:"assets/draughts/potential.webp", marketPrice:3260000, tone:"potential"},
  {name:"Adaptation Draught", image:"assets/draughts/adaptation.webp", marketPrice:6100000, tone:"adaptation"},
  {name:"Fury Draught", image:"assets/draughts/fury.webp", marketPrice:4410000, tone:"fury"},
  {name:"Corruption Draught", image:"assets/draughts/corruption.webp", marketPrice:8150000, tone:"corruption"}
];
const DRAUGHT_META_BY_NAME = new Map(DRAUGHT_META.map(x=>[x.name,x]));

const HARMONY_SPECIAL_ELIXIRS = [
  {
    name:"Elixir of Human Hunt", blueName:"Elixir of Perfect Human Hunt",
    icon:"https://bdocodex.com/items/new_icon/03_etc/08_potion/00000607.webp",
    blueIcon:"https://bdocodex.com/items/new_icon/03_etc/08_potion/00000608.webp",
    recipe:[["Clown's Blood",1],["Fortune Teller Mushroom",4],["Maple Sap",4],["Black Stone Powder",3]]
  },
  {
    name:"Elixir of Demihuman Hunt", blueName:"Elixir of Fierce Demihuman Hunt",
    icon:"https://bdocodex.com/items/new_icon/03_etc/08_potion/00000615.webp",
    blueIcon:"https://bdocodex.com/items/new_icon/03_etc/08_potion/00000616.webp",
    recipe:[["Sinner's Blood",1],["Arrow Mushroom",4],["Fir Sap",4],["Black Stone Powder",3]]
  },
  {
    name:"Griffon's Elixir", blueName:"Strong Griffon's Elixir",
    icon:"https://bdocodex.com/items/new_icon/03_etc/08_potion/00000744.webp",
    blueIcon:"https://bdocodex.com/items/new_icon/03_etc/08_potion/00000745.webp",
    recipe:[["Griffon Claw",1],["Cedar Sap",6],["Trace of Nature",3],["Purified Water",3],["Sinner's Blood",2]]
  },
  {
    name:"Elixir of Will", blueName:"Elixir of Remarkable Will",
    icon:"https://bdocodex.com/items/new_icon/03_etc/08_potion/00000639.webp",
    blueIcon:"https://bdocodex.com/items/new_icon/03_etc/08_potion/00000640.webp",
    recipe:[["Pure Powder Reagent",1],["Sunrise Herb",4],["Wolf Blood",6],["Purified Water",3]]
  },
  {
    name:"Elixir of Edania", blueName:"Strong Elixir of Edania",
    icon:"https://bdocodex.com/items/new_icon/03_etc/08_potion/00001409.webp",
    blueIcon:"https://bdocodex.com/items/new_icon/03_etc/08_potion/00001410.webp",
    recipe:[["Sinner's Blood",2],["Trace of Nature",4],["Old Tree Bark",5],["Clear Liquid Reagent",5],["Caphras Tree Sap",6]]
  }
];
const HARMONY_SPECIAL_ELIXIR_BY_NAME = new Map();
for(const item of HARMONY_SPECIAL_ELIXIRS){
  HARMONY_SPECIAL_ELIXIR_BY_NAME.set(item.name,{...item,icon:item.icon});
  HARMONY_SPECIAL_ELIXIR_BY_NAME.set(item.blueName,{...item,name:item.blueName,icon:item.blueIcon});
}
const RECIPE_EXTRA_ICON_BY_NAME = new Map([
  ["Black Stone Powder","https://bdocodex.com/items/new_icon/03_etc/07_productmaterial/00004901.webp"],
  ["Fir Sap","https://bdocodex.com/items/new_icon/03_etc/07_productmaterial/00005009.webp"],
  ["Griffon Claw","https://bdocodex.com/items/new_icon/03_etc/07_productmaterial/00009741.webp"],
  ["Sunrise Herb","https://bdocodex.com/items/new_icon/03_etc/07_productmaterial/00005401.webp"],
  ["Caphras Tree Sap","https://bdocodex.com/items/new_icon/03_etc/07_productmaterial/00005025.webp"]
]);
const HARMONY_RECIPE_BOOK = {
  "base-normal": {
    subtitle: "Base variant",
    recipe: [
      ["Berserk Draught",1],["Potential Draught",1],["Adaptation Draught",1],["Fury Draught",1],["Corruption Draught",1]
    ]
  },
  "base-immortal": {
    subtitle: "Base variant",
    recipe: [["Harmony Draught",1],["Corrupt Oil of Immortality",6]]
  },
  "human-normal": {
    subtitle: "Human variant",
    recipe: [["Harmony Draught",1],["Elixir of Human Hunt",3],["Elixir of Will",3],["Spellbound Catalyst",1]]
  },
  "human-immortal": {
    subtitle: "Human variant",
    recipe: [["[Party] Harmony Draught – Human",1],["Corrupt Oil of Immortality",6]]
  },
  "demihuman-normal": {
    subtitle: "Demihuman variant",
    recipe: [["Harmony Draught",1],["Elixir of Demihuman Hunt",3],["Elixir of Will",3],["Spellbound Catalyst",1]]
  },
  "demihuman-immortal": {
    subtitle: "Demihuman variant",
    recipe: [["[Party] Harmony Draught – Demihuman",1],["Corrupt Oil of Immortality",6]]
  },
  "kamasylvia-normal": {
    subtitle: "Kamasylvia variant",
    recipe: [["Harmony Draught",1],["Griffon's Elixir",3],["Elixir of Will",3],["Spellbound Catalyst",1]]
  },
  "kamasylvia-immortal": {
    subtitle: "Kamasylvia variant",
    recipe: [["[Party] Harmony Draught – Kamasylvia",1],["Corrupt Oil of Immortality",6]]
  },
  "edania-normal": {
    subtitle: "Edania variant",
    recipe: [["Harmony Draught",1],["Elixir of Edania",3],["Elixir of Will",3],["Spellbound Catalyst",1]]
  },
  "edania-immortal": {
    subtitle: "Edania variant",
    recipe: [["[Party] Harmony Draught – Edania",1],["Corrupt Oil of Immortality",6]]
  }
};

const defaults = {
  target:100, avgOutput:2.5, tax:30, bluePrice:50000,
  harmonyPrice:0, sellQty:100, harmonySpecial:"human-normal",
  draughtStock:Object.fromEntries(Object.keys(DATA.draughtGroups).map(x=>[x,0])),
  draughtPrices:Object.fromEntries(DRAUGHT_META.map(x=>[x.name,x.marketPrice])),
  elixirs:Object.fromEntries(allElixirs.map(x=>[x,{greenStock:0,blueStock:0,blueUpgrade:0}])),
  elixirPrices:Object.fromEntries(ELIXIR_CATALOG.map(x=>[x.name,0])),
  raw:Object.fromEntries(rawNames.map(x=>[x,{have:0,price:x==="Blue Reagent"?50000:0}]))
};
let state = loadState();
let rawFilter = "all";
let rawSearch = "";
let rawCategory = "all";
let rawPage = 1;
let rawPageSize = 10;
let recipeLibraryTab = "elixirs";
let recipeLibrarySearch = "";
let ocrMatches = [];
let ocrProcessedBlob = null;
const MATERIAL_SCAN_LIBRARY = (window.BDO_MATERIAL_LIBRARY || []).map(item=>({...item,scanGroup:"materials",scanLabel:"Material",scanLocal:true}));
const EXTRA_SCAN_LIBRARY = [
  ...ELIXIR_CATALOG.map(item=>({name:item.name,id:item.itemId||`elixir:${item.name}`,icon:item.icon,scanGroup:"elixir",scanLabel:item.grade==="higher"?"Higher-grade Elixir":"Elixir",scanLocal:false})),
  ...HARMONY_SPECIAL_ELIXIRS.flatMap(item=>[
    {name:item.name,id:`special-elixir:${item.name}`,icon:item.icon,scanGroup:"elixir",scanLabel:"Harmony Elixir",scanLocal:false},
    {name:item.blueName,id:`special-elixir:${item.blueName}`,icon:item.blueIcon,scanGroup:"elixir",scanLabel:"Higher-grade Harmony Elixir",scanLocal:false}
  ]),
  ...DRAUGHT_META.map((item,i)=>({name:item.name,id:`draught:${i+1}`,icon:item.image,scanGroup:"draught",scanLabel:"Draught",scanLocal:true})),
  ...HARMONY_SPECIALS.map(item=>({name:item.name,id:`harmony:${item.id}`,icon:item.image,scanGroup:"harmony",scanLabel:item.mode==="IMMORTAL"?"Immortal Harmony":"Harmony Special",scanLocal:true}))
];
const BUILTIN_ICON_LIBRARY = [...new Map([...MATERIAL_SCAN_LIBRARY,...EXTRA_SCAN_LIBRARY].map(item=>[item.name,item])).values()];
const SCAN_SCOPE_LABELS = {all:"All",materials:"Materials",elixir:"Elixirs",draught:"Draughts",harmony:"Harmony"};
let scanLibraryScope = "all";
function scanScopeItems(scope=scanLibraryScope){return BUILTIN_ICON_LIBRARY.filter(item=>scope==="all"||item.scanGroup===scope)}
function scanCandidateNames(scope=scanLibraryScope){return scanScopeItems(scope).map(item=>item.name)}

const MATERIAL_ICON_BY_NAME = new Map(BUILTIN_ICON_LIBRARY.map(x=>[x.name,x.icon]));
const STORAGE_EXTRA_ICON_BY_NAME = new Map(STORAGE_EXTRA_ITEMS.map(x=>[x.name,x.icon]));
const ELIXIR_ICON_BY_NAME = new Map(ELIXIR_CATALOG.map(x=>[x.name,x.icon]));
function materialIcon(name){return MATERIAL_ICON_BY_NAME.get(name)||STORAGE_EXTRA_ICON_BY_NAME.get(name)||ELIXIR_ICON_BY_NAME.get(name)||DRAUGHT_META_BY_NAME.get(name)?.image||""}
function materialCategory(name){
  if(/Mushroom/i.test(name))return "Mushroom";
  if(/Blood/i.test(name))return "Blood";
  if(/Sap$/i.test(name))return "Sap";
  if(/^Trace of /i.test(name))return "Trace";
  if(/^Powder of /i.test(name))return "Powder";
  if(/Reagent/i.test(name))return "Reagent";
  if(/^Oil of /i.test(name))return "Oil";
  if(/Water/i.test(name))return "Water";
  if(/Catalyst/i.test(name))return "Catalyst";
  if(/Branch|Knot|Bark|Lump/i.test(name))return "Tree / Branch";
  if(/Leaf|Azalea|Grass|Flower/i.test(name))return "Herb / Leaf";
  if(/Potion/i.test(name))return "Potion";
  return "Other";
}
function storageGroupForRaw(name){return ALCHEMY_INTERMEDIATES.has(name)?"Alchemy Intermediates":"Raw Materials"}
function storageItemCell(row){
  const icon=row.icon||materialIcon(row.name);
  const subtitle=row.subtitle||row.group||materialCategory(row.name);
  const tag=row.optional?`<span class="storage-optional-tag">OPTIONAL</span>`:"";
  return `<div class="storage-material-cell storage-item-cell">${icon?`<img src="${icon}" alt="" loading="lazy">`:""}<div><strong>${row.name}</strong><small>${subtitle}${tag}</small></div></div>`
}

const PRETRAINED_TOOLTIP_LIBRARY = window.BDO_PRETRAINED_TOOLTIP_LIBRARY || [];
const FOREGROUND_REFERENCE_LIBRARY = window.BDO_FOREGROUND_REFERENCE_LIBRARY || [];
const FOREGROUND_REFERENCE_BY_NAME = new Map(FOREGROUND_REFERENCE_LIBRARY.map(x=>[x.name,x]));
const PRETRAINED_REFERENCE_NAMES = new Set(PRETRAINED_TOOLTIP_LIBRARY.map(x=>x.name));
const PRETRAINED_ITEM_BY_NAME = new Map(PRETRAINED_TOOLTIP_LIBRARY.map(x=>[x.name,x]));
let iconRefLibrary = BUILTIN_ICON_LIBRARY;
let pretrainedIconSamples = {};
let pretrainedScreenshotReady = false;
let pretrainedScreenshotPromise = null;
let iconScanRows = [];
let currentStorageImageFile = null;
let runtimeIconLibraryPromise = null;
let runtimeIconLibraryReady = false;
let quickScanRunning = false;
let gridCropLocked = false;
let gridSnapMeta = null;
let currentScreenStream = null;
let cropSelection = null;
let cropDragging = false;
let cropDragStart = null;
let adaptiveIconSamples = loadAdaptiveIconSamples();
let gridScalePct = 100; // legacy compatibility
let gridScaleXPct = 100;
let gridScaleYPct = 100;
let gridOffsetXPct = 0;
let gridOffsetYPct = 0;
let gridManualLines = {x:null,y:null};
let gridLineEditEnabled = true;
let gridLineDrag = null;

const LIVE_PENDING_KEY = "bdo-harmony-live-learning-pending-v1";
const LIVE_SAMPLE_MS = 1300;
const LIVE_TOOLTIP_MS = 700;
const LIVE_TOOLTIP_RETRY_MS = 1350;
const LIVE_TOOLTIP_CHANGE_THRESHOLD = 0.018;
let livePendingSamples = loadLivePendingSamples();
let liveLearning = {
  active:false, processing:false, timer:null, frameCount:0,
  lastTooltipAt:0, tooltipWorker:null, lastGridFit:0,
  promotedThisRun:0, tooltipLearnedThisRun:0,
  lastFrame:null, lastRows:null, lastGridCanvas:null, lastTooltipFingerprint:null,
  lastTooltipOcrAt:0, lastTooltipResult:"", tooltipRetryCount:0,
  tooltipLoop:null, tooltipBusy:false
};
let learningStatusFilter = "all";
let learningStatusSearch = "";
let screenshotLearningQueue = [];
let screenshotLearningBusy = false;
let screenshotLearningImported = 0;

function clone(obj){return JSON.parse(JSON.stringify(obj))}
function loadAdaptiveIconSamples(){
  try{return JSON.parse(localStorage.getItem(LEARNED_ICON_KEY)||"{}")||{}}catch{return {}}
}
function saveAdaptiveIconSamples(){
  try{localStorage.setItem(LEARNED_ICON_KEY,JSON.stringify(adaptiveIconSamples))}catch(err){console.warn("adaptive icon save",err)}
}
async function ensurePretrainedTooltipSamples(){
  if(pretrainedScreenshotReady)return pretrainedIconSamples;
  if(pretrainedScreenshotPromise)return pretrainedScreenshotPromise;
  pretrainedScreenshotPromise=(async()=>{
    const samples={};
    const failures=[];
    for(const name of rawNames){
      const rebuilt=FOREGROUND_REFERENCE_BY_NAME.get(name);
      if(rebuilt?.descriptor?.schema>=3){
        samples[name]=[rebuilt.descriptor];
        continue;
      }
      // Fallback only if a rebuilt descriptor is unexpectedly missing.
      const old=PRETRAINED_ITEM_BY_NAME.get(name);
      try{
        if(!old?.icon)throw new Error("missing raw reference");
        const img=await imageFromSource(old.icon);
        const c=document.createElement("canvas");
        c.width=img.naturalWidth||img.width;c.height=img.naturalHeight||img.height;
        c.getContext("2d").drawImage(img,0,0);
        const desc=compactDescriptorForLearning(iconDescriptorFromCanvas(c));
        if(desc?.schema>=3)samples[name]=[desc];else failures.push(name);
      }catch(err){failures.push(name);console.warn("foreground reference fallback",name,err)}
    }
    pretrainedIconSamples=samples;
    pretrainedScreenshotReady=true;
    const ready=rawNames.filter(name=>(samples[name]?.length||0)>0).length;
    const missing=rawNames.filter(name=>!(samples[name]?.length));
    renderLearningStatus();
    renderReferenceRebuildPreview();
    renderMaterialLibrary();
    updateScreenshotLearningUi(`${ready}/${rawNames.length} foreground descriptors ready${missing.length?` · missing: ${missing.join(", ")}`:""}.`);
    const badge=document.querySelector("#scannerReadyBadge");
    if(badge){
      badge.textContent=missing.length?`FOREGROUND REFS · ${ready}/${rawNames.length}`:`FOREGROUND REFS · ${ready}/${rawNames.length} READY`;
      badge.classList.toggle("warn",!!missing.length);
    }
    const ocrStatus=document.querySelector("#ocrStatus");
    if(ocrStatus && !ocrMatches.length){
      ocrStatus.className=missing.length?"ocr-status warn":"ocr-status ok";
      ocrStatus.textContent=missing.length?`Foreground rebuild: ${ready}/${rawNames.length} ready · missing ${missing.join(", ")}.`:`Foreground rebuild complete: ${ready}/${rawNames.length} references use schema v3. Matcher tuning comes after visual verification.`;
    }
    return samples;
  })().catch(err=>{pretrainedScreenshotPromise=null;throw err});
  return pretrainedScreenshotPromise;
}
function quantizeArray(arr,places=3){
  const m=10**places;return Array.from(arr||[],v=>Math.round((Number(v)||0)*m)/m);
}
function compactDescriptorForLearning(desc){
  if(!desc)return null;
  const out={
    schema:3,
    hist:quantizeArray(desc.hist),
    rgbHist:(desc.rgbHist||[]).map(x=>quantizeArray(x)),
    colorGrid:quantizeArray(desc.colorGrid),
    fineColorMap:quantizeArray(desc.fineColorMap),
    gray:quantizeArray(desc.gray),
    mask:Array.from(desc.mask||[],v=>v?1:0),
    edge:quantizeArray(desc.edge),
    alphaGrid:quantizeArray(desc.alphaGrid),
    fill:Number(desc.fill)||0,
    aspect:Number(desc.aspect)||1,
    centroidX:Number(desc.centroidX)||.5,
    centroidY:Number(desc.centroidY)||.5,
    bboxFill:Number(desc.bboxFill)||0
  };
  return out;
}
function rememberAdaptiveIcon(name,desc){
  if(!name||!desc)return;
  const compact=compactDescriptorForLearning(desc);
  if(!compact)return;
  const list=adaptiveIconSamples[name]||[];
  // Avoid filling memory with near-identical corrections.
  const duplicate=list.some(x=>learnedDescriptorSimilarity(compact,x)>.985);
  if(!duplicate){
    list.unshift(compact);
    adaptiveIconSamples[name]=list.slice(0,4);
    saveAdaptiveIconSamples();
    renderLearningStatus();
  }
}
function clearAdaptiveIconSamples(){
  adaptiveIconSamples={};
  try{localStorage.removeItem(LEARNED_ICON_KEY)}catch{}
  renderLearningStatus();
}
function adaptiveSampleCount(){
  return Object.values(adaptiveIconSamples).reduce((a,b)=>a+(b?.length||0),0);
}

function loadLivePendingSamples(){
  try{
    const parsed=JSON.parse(localStorage.getItem(LIVE_PENDING_KEY)||"{}");
    return parsed&&typeof parsed==="object"?parsed:{};
  }catch{return {}}
}
function saveLivePendingSamples(){
  try{localStorage.setItem(LIVE_PENDING_KEY,JSON.stringify(livePendingSamples))}catch(err){console.warn("live pending save",err)}
}
function clearLivePendingSamples(){
  livePendingSamples={};
  try{localStorage.removeItem(LIVE_PENDING_KEY)}catch{}
  updateLiveLearningUi();
}
function livePendingCount(){
  return Object.values(livePendingSamples).reduce((sum,list)=>sum+(Array.isArray(list)?list.length:0),0);
}
function pretrainedMaterialCount(){
  return rawNames.filter(name=>(pretrainedIconSamples[name]?.length||0)>0).length;
}
function learnedMaterialCount(){
  // Compatibility name used by scanner UI: "ready reference" count, not user learning count.
  return rawNames.filter(name=>(pretrainedIconSamples[name]?.length||0)+(adaptiveIconSamples[name]?.length||0)>0).length;
}
function addedMaterialCount(){
  return rawNames.filter(name=>(adaptiveIconSamples[name]?.length||0)>0).length;
}
function addedSampleCount(){
  return Object.values(adaptiveIconSamples).reduce((sum,list)=>sum+(Array.isArray(list)?list.length:0),0);
}
function pendingMaterialCount(){
  const pendingNames=new Set(screenshotLearningQueue.filter(x=>x.status==="review"&&x.proposedName).map(x=>x.proposedName));
  return [...pendingNames].filter(name=>!PRETRAINED_REFERENCE_NAMES.has(name)&&!(adaptiveIconSamples[name]?.length)).length;
}
function learningStateForMaterial(name){
  const pretrainedSamples=Array.isArray(pretrainedIconSamples[name])?pretrainedIconSamples[name].length:0;
  const manifestPretrained=PRETRAINED_REFERENCE_NAMES.has(name);
  const userSamples=Array.isArray(adaptiveIconSamples[name])?adaptiveIconSamples[name].length:0;
  const pendingEntries=screenshotLearningQueue.filter(x=>x.status==="review"&&x.proposedName===name);
  const hasReady=pretrainedSamples>0||userSamples>0;
  const state=pretrainedSamples>0?"pretrained":(userSamples>0?"added":(pendingEntries.length?"review":"missing"));
  return {state,hasReady,manifestPretrained,pretrainedSamples,userSamples,pendingEntries:pendingEntries.length};
}
function renderLearningStatus(){
  const list=document.querySelector("#learningStatusList");
  if(!list)return;
  const total=rawNames.length||50;
  const pretrained=pretrainedMaterialCount();
  const addedMats=addedMaterialCount();
  const reviewNames=new Set(screenshotLearningQueue.filter(x=>x.status==="review"&&x.proposedName).map(x=>x.proposedName));
  const review=reviewNames.size;
  const missing=rawNames.filter(name=>!(pretrainedIconSamples[name]?.length)&&!(adaptiveIconSamples[name]?.length)).length;
  const summary=document.querySelector("#learningStatusSummary");
  const allCount=document.querySelector("#learningAllCount");
  const pretrainedCount=document.querySelector("#learningLearnedCount");
  const addedCount=document.querySelector("#learningAddedCount");
  const pendingCount=document.querySelector("#learningPendingMatCount");
  const missingCount=document.querySelector("#learningMissingCount");
  const progress=document.querySelector("#learningProgressBar");
  if(summary)summary.textContent=`${pretrained} / ${total} PRETRAINED · ${addedSampleCount()} ADDED SAMPLE${addedSampleCount()===1?"":"S"}`;
  if(allCount)allCount.textContent=total;
  if(pretrainedCount)pretrainedCount.textContent=pretrained;
  if(addedCount)addedCount.textContent=addedMats;
  if(pendingCount)pendingCount.textContent=review;
  if(missingCount)missingCount.textContent=missing;
  if(progress)progress.style.width=`${Math.min(100,(total-missing)/Math.max(1,total)*100)}%`;

  const iconByName=new Map(BUILTIN_ICON_LIBRARY.map(x=>[x.name,x.icon]));
  const q=learningStatusSearch.trim().toLowerCase();
  const rows=rawNames.map(name=>({name,...learningStateForMaterial(name)})).filter(row=>{
    if(learningStatusFilter!=="all"){
      if(learningStatusFilter==="pretrained" && row.state!=="pretrained")return false;
      if(learningStatusFilter==="added" && row.userSamples<=0)return false;
      if(learningStatusFilter==="review" && row.pendingEntries<=0)return false;
      if(learningStatusFilter==="missing" && row.hasReady)return false;
    }
    return !q||row.name.toLowerCase().includes(q);
  });
  list.innerHTML=rows.length?rows.map(row=>{
    const icon=iconByName.get(row.name)||"";
    let badge,meta,rowClass=row.state;
    if(row.pretrainedSamples>0){
      badge='<span class="learning-state-badge learned">✓ PRETRAINED</span>';
      meta=`Pretrained reference ready${row.userSamples?` · +${row.userSamples} added sample${row.userSamples===1?"":"s"}`:""}${row.pendingEntries?` · ${row.pendingEntries} review`:""}`;
      rowClass="pretrained";
    }else if(row.userSamples>0){
      badge='<span class="learning-state-badge learned">＋ ADDED</span>';
      meta=`${row.userSamples} user-added reference${row.userSamples===1?"":"s"}`;
      rowClass="added";
    }else if(row.pendingEntries){
      badge='<span class="learning-state-badge pending">● REVIEW</span>';
      meta=`${row.pendingEntries} screenshot${row.pendingEntries===1?"":"s"} awaiting review`;
      rowClass="review";
    }else{
      badge='<span class="learning-state-badge missing">○ MISSING REF</span>';
      meta=row.manifestPretrained?'Manifest entry exists but runtime descriptor failed to load':'No pretrained reference';
      rowClass="missing";
    }
    return `<div class="learning-status-row ${rowClass}">
      <div class="learning-material">${icon?`<img src="${icon}" alt="">`:""}<strong>${row.name}</strong></div>
      <div class="learning-material-meta">${meta}</div>
      ${badge}
    </div>`;
  }).join(""):'<div class="learning-empty">No materials match this filter.</div>';

  const badge=document.querySelector("#scannerReadyBadge");
  if(badge){
    badge.textContent=missing?`REFERENCE LIBRARY · ${total-missing}/${total}`:`REFERENCE LIBRARY · ${total}/${total} READY`;
    badge.classList.toggle("warn",!!missing);
  }
}
function renderReferenceRebuildPreview(){
  const grid=document.querySelector("#referenceRebuildGrid");
  const summary=document.querySelector("#referenceRebuildSummary");
  const note=document.querySelector("#referenceRebuildNote");
  if(!grid)return;
  const rows=[...FOREGROUND_REFERENCE_LIBRARY].sort((a,b)=>a.name.localeCompare(b.name));
  const ready=rows.filter(x=>x.status==="ready"&&x.descriptor?.schema>=3).length;
  const review=rows.length-ready;
  if(summary)summary.textContent=`${ready}/${rawNames.length} READY${review?` · ${review} REVIEW`:""}`;
  if(note)note.textContent=`Schema v3 · RAW image → foreground mask → normalized sprite → descriptor. ${ready}/${rawNames.length} passed build-time checks.`;
  grid.innerHTML=rows.map(row=>{
    const m=row.metrics||{};
    const cls=row.status==="ready"?"ready":"review";
    return `<article class="reference-rebuild-card ${cls}">
      <div class="reference-rebuild-images">
        <figure><img src="${row.rawIcon}" alt=""><figcaption>RAW</figcaption></figure>
        <span>→</span>
        <figure class="foreground"><img src="${row.foregroundIcon}" alt=""><figcaption>FOREGROUND</figcaption></figure>
        <figure class="mask"><img src="${row.maskIcon}" alt=""><figcaption>MASK</figcaption></figure>
      </div>
      <div class="reference-rebuild-meta">
        <strong>${row.name}</strong>
        <span>${row.status==="ready"?"✓ READY":"⚠ REVIEW"}</span>
        <small>v${row.schema} · fg ${m.foregroundPixels||0}px · fill ${((m.fill||0)*100).toFixed(1)}% · aspect ${(m.aspect||1).toFixed(2)}</small>
      </div>
    </article>`;
  }).join("");
} 

function updateLiveLearningUi(extra=""){
  const bar=document.querySelector("#liveLearningBar");
  const btn=document.querySelector("#liveLearnBtn");
  const stateEl=document.querySelector("#liveLearningState");
  const gridEl=document.querySelector("#liveLearningGrid");
  const trusted=document.querySelector("#liveTrustedCount");
  const pending=document.querySelector("#livePendingCount");
  const frames=document.querySelector("#liveFrameCount");
  if(bar)bar.hidden=!liveLearning.active && liveLearning.frameCount===0;
  if(btn){
    btn.textContent=liveLearning.active?"■ Stop Live":"▶ Tooltip Learn";
    btn.classList.toggle("active",liveLearning.active);
  }
  if(stateEl)stateEl.textContent=liveLearning.active?"LIVE LEARNING":"LIVE PAUSED";
  if(gridEl)gridEl.textContent=extra||(liveLearning.lastGridFit?`Grid ${liveLearning.lastGridFit}% · sampling every ${(LIVE_SAMPLE_MS/1000).toFixed(1)}s`:"Waiting for grid…");
  if(trusted)trusted.textContent=`${learnedMaterialCount()}/${rawNames.length}`;
  if(pending)pending.textContent=pendingMaterialCount();
  if(frames)frames.textContent=liveLearning.frameCount;
  renderLearningStatus();
}
function setLiveTooltipStatus(text,kind=""){
  const el=document.querySelector("#liveTooltipStatus");
  if(!el)return;
  el.textContent=text;
  el.className=`live-tooltip-status ${kind}`.trim();
}
function livePendingSimilarity(desc,entry){
  return learnedDescriptorSimilarity(desc,entry?.desc||null);
}
function registerLiveEvidence(name,desc,{score=0,margin=0,source="consensus",labelConfidence=0}={}){
  if(!name||!desc)return {promoted:false};
  const compact=compactDescriptorForLearning(desc);
  if(!compact)return {promoted:false};
  const list=livePendingSamples[name]||[];
  let entry=null,bestSim=0;
  for(const x of list){
    const sim=livePendingSimilarity(compact,x);
    if(sim>bestSim){bestSim=sim;entry=x}
  }
  if(!entry||bestSim<.925){
    entry={desc:compact,hits:0,tooltipHits:0,scoreSum:0,marginSum:0,bestScore:0,lastSeen:0};
    list.push(entry);
    while(list.length>5)list.shift();
    livePendingSamples[name]=list;
  }
  entry.hits=(entry.hits||0)+1;
  entry.scoreSum=(entry.scoreSum||0)+score;
  entry.marginSum=(entry.marginSum||0)+margin;
  entry.bestScore=Math.max(entry.bestScore||0,score);
  entry.lastSeen=Date.now();
  if(source==="tooltip")entry.tooltipHits=(entry.tooltipHits||0)+1;
  const avgScore=entry.scoreSum/Math.max(1,entry.hits);
  const avgMargin=entry.marginSum/Math.max(1,entry.hits);
  const tooltipStrong=source==="tooltip" && ((labelConfidence>=.92&&score>=.54)||(entry.tooltipHits>=2&&score>=.46));
  const consensusStrong=entry.hits>=4 && avgScore>=.835 && avgMargin>=.035 && entry.bestScore>=.86;
  let promoted=false;
  if(tooltipStrong||consensusStrong){
    const before=adaptiveSampleCount();
    rememberAdaptiveIcon(name,desc);
    promoted=adaptiveSampleCount()>before;
    if(promoted){
      liveLearning.promotedThisRun++;
      if(source==="tooltip")liveLearning.tooltipLearnedThisRun++;
      const idx=list.indexOf(entry);if(idx>=0)list.splice(idx,1);
      if(!list.length)delete livePendingSamples[name];
    }
  }
  saveLivePendingSamples();
  updateLiveLearningUi();
  return {promoted,avgScore,avgMargin,hits:entry.hits,tooltipHits:entry.tooltipHits||0};
}
function canvasFromVideoFrame(video){
  const c=document.createElement("canvas");
  c.width=video.videoWidth;c.height=video.videoHeight;
  c.getContext("2d",{willReadFrequently:true}).drawImage(video,0,0,c.width,c.height);
  return c;
}
async function extractLiveGridFrame(){
  const video=document.querySelector("#screenVideo");
  const original=document.querySelector("#screenOriginalCanvas");
  const display=document.querySelector("#screenCropCanvas");
  if(!video||!video.videoWidth||!video.videoHeight||!original||!display)return null;
  original.width=video.videoWidth;original.height=video.videoHeight;
  original.getContext("2d",{willReadFrequently:true}).drawImage(video,0,0,original.width,original.height);
  const maxW=1360,maxH=820,scale=Math.min(1,maxW/original.width,maxH/original.height);
  display.width=Math.max(1,Math.round(original.width*scale));
  display.height=Math.max(1,Math.round(original.height*scale));
  const sel=autoDetectStorageGridSelection();
  if(!sel)return null;
  const scaleX=original.width/display.width,scaleY=original.height/display.height;
  const sx=Math.max(0,Math.round(sel.x*scaleX)),sy=Math.max(0,Math.round(sel.y*scaleY));
  const sw=Math.min(original.width-sx,Math.max(1,Math.round(sel.w*scaleX)));
  const sh=Math.min(original.height-sy,Math.max(1,Math.round(sel.h*scaleY)));
  const rough=document.createElement("canvas");rough.width=sw;rough.height=sh;
  rough.getContext("2d").drawImage(original,sx,sy,sw,sh,0,0,sw,sh);
  const roughFile=await canvasToGridFile(rough,"live-rough");
  const snap=await autoSnapGridFile(roughFile);
  if(!snap?.snapped)return null;
  const fit=gridFitLabel(snap.confidence);
  const gridRect={x:sx+(snap.bounds?.x||0),y:sy+(snap.bounds?.y||0),w:snap.bounds?.w||sw,h:snap.bounds?.h||sh};
  return {file:snap.file,meta:snap,fit,fullCanvas:original,gridRect};
}
function tooltipCropCanvases(full,rect){
  // v17.3: scan several compact zones around the grid. BDO can place the tooltip
  // on either side, partly overlapping the storage window, or slightly above/below it.
  const regions=[];
  const push=(label,x,y,w,h)=>{
    x=Math.max(0,Math.floor(x));y=Math.max(0,Math.floor(y));
    w=Math.min(full.width-x,Math.max(1,Math.floor(w)));
    h=Math.min(full.height-y,Math.max(1,Math.floor(h)));
    if(w<90||h<70)return;
    regions.push({label,x,y,w,h});
  };
  const gw=rect.w,gh=rect.h;
  const yPad=gh*.11;
  const tallY=rect.y-yPad,tallH=gh*1.22;
  // Near and far side bands. The far variants catch wide tooltip panels.
  push("left-near", rect.x-gw*.72, tallY, gw*.72, tallH);
  push("left-wide", rect.x-gw*1.42, tallY, gw*1.42, tallH);
  push("right-near", rect.x+gw, tallY, gw*.72, tallH);
  push("right-wide", rect.x+gw, tallY, gw*1.42, tallH);
  // Some BDO layouts put the tooltip partially over/above the grid.
  push("grid-left-overlap", rect.x-gw*.42, rect.y-gh*.03, gw*.72, gh*1.06);
  push("grid-right-overlap", rect.x+gw*.70, rect.y-gh*.03, gw*.72, gh*1.06);

  const variants=[];
  for(const r of regions){
    const base=document.createElement("canvas");
    const scale=Math.min(2.15,980/Math.max(1,r.w));
    base.width=Math.max(1,Math.round(r.w*scale));
    base.height=Math.max(1,Math.round(r.h*scale));
    const bctx=base.getContext("2d",{willReadFrequently:true});
    bctx.imageSmoothingEnabled=false;
    bctx.drawImage(full,r.x,r.y,r.w,r.h,0,0,base.width,base.height);

    // Pass A: lightly enhanced grayscale; preserves anti-aliased BDO text.
    const soft=cloneCanvas(base),sctx=soft.getContext("2d",{willReadFrequently:true});
    let img=sctx.getImageData(0,0,soft.width,soft.height),d=img.data,mean=0;
    for(let i=0;i<d.length;i+=4)mean+=(.299*d[i]+.587*d[i+1]+.114*d[i+2]);
    mean/=Math.max(1,d.length/4);
    for(let i=0;i<d.length;i+=4){
      const rr=d[i],gg=d[i+1],bb=d[i+2],max=Math.max(rr,gg,bb),min=Math.min(rr,gg,bb),sat=max-min;
      let g=.299*rr+.587*gg+.114*bb;
      const neutral=Math.max(.32,1-sat/190);
      g=(g-mean)*2.05+164;
      g=Math.max(0,Math.min(255,g*neutral));
      d[i]=d[i+1]=d[i+2]=g;d[i+3]=255;
    }
    sctx.putImageData(img,0,0);
    variants.push({label:r.label+":soft",canvas:soft});

    // Pass B: bright neutral text mask. Good for gold/white tooltip names.
    const mask=cloneCanvas(base),mctx=mask.getContext("2d",{willReadFrequently:true});
    img=mctx.getImageData(0,0,mask.width,mask.height);d=img.data;
    for(let i=0;i<d.length;i+=4){
      const rr=d[i],gg=d[i+1],bb=d[i+2];
      const max=Math.max(rr,gg,bb),min=Math.min(rr,gg,bb),sat=max-min;
      const lum=.299*rr+.587*gg+.114*bb;
      const goldish=rr>125&&gg>90&&bb<155&&rr>bb*1.15;
      const neutral=lum>125&&sat<92;
      const v=(goldish||neutral)?255:0;
      d[i]=d[i+1]=d[i+2]=v;d[i+3]=255;
    }
    mctx.putImageData(img,0,0);
    variants.push({label:r.label+":mask",canvas:mask});
  }
  return variants;
}
function tooltipFingerprint(regions){
  const out=[];
  for(const region of regions){
    const c=region.canvas,ctx=c.getContext("2d",{willReadFrequently:true});
    const w=c.width,h=c.height,d=ctx.getImageData(0,0,w,h).data;
    const gx=18,gy=12;
    for(let yy=0;yy<gy;yy++)for(let xx=0;xx<gx;xx++){
      const x=Math.min(w-1,Math.floor((xx+.5)*w/gx));
      const y=Math.min(h-1,Math.floor((yy+.5)*h/gy));
      const k=(y*w+x)*4;out.push((d[k]+d[k+1]+d[k+2])/(255*3));
    }
  }
  return out;
}
function tooltipFingerprintDistance(a,b){
  if(!a||!b||a.length!==b.length)return 1;
  let d=0;for(let i=0;i<a.length;i++)d+=Math.abs(a[i]-b[i]);
  return d/Math.max(1,a.length);
}
async function ensureLiveTooltipWorker(){
  if(liveLearning.tooltipWorker)return liveLearning.tooltipWorker;
  if(!window.Tesseract?.createWorker)return null;
  const worker=await Tesseract.createWorker("eng");
  try{await worker.setParameters({preserve_interword_spaces:"1",tessedit_pageseg_mode:"11"})}catch{}
  liveLearning.tooltipWorker=worker;
  return worker;
}
function matchTooltipMaterial(text){
  const raw=String(text||"");
  if(!raw.trim())return null;
  const normalized=normalizeName(raw);
  let best=null;
  for(const name of rawNames){
    const nn=normalizeName(name);
    const exact=normalized.includes(nn);
    let score=exact?1:0;
    for(const line of raw.split(/\r?\n/))score=Math.max(score,scoreName(line,name));
    if(!best||score>best.score)best={name,score,exact};
  }
  return best&&best.score>=.68?best:null;
}
function screenshotEscapeHtml(v){
  return String(v??"").replace(/[&<>\"]/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));
}
function screenshotCanvasFromBitmap(bitmap){
  const c=document.createElement("canvas");
  c.width=bitmap.width;c.height=bitmap.height;
  c.getContext("2d",{willReadFrequently:true}).drawImage(bitmap,0,0);
  return c;
}
function screenshotThumbCanvas(full,maxW=150){
  const scale=Math.min(1,maxW/full.width);
  const c=document.createElement("canvas");
  c.width=Math.max(1,Math.round(full.width*scale));
  c.height=Math.max(1,Math.round(full.height*scale));
  c.getContext("2d").drawImage(full,0,0,c.width,c.height);
  return c;
}
function tooltipScreenshotIconCanvas(full){
  // Tooltip layout used by BDO: icon sits below the title in the upper-left.
  // Relative coordinates keep this usable across common UI scales/resolutions.
  const side=Math.max(42,Math.min(96,Math.round(full.width*.155)));
  const sx=Math.max(0,Math.round(full.width*.022));
  const sy=Math.max(0,Math.round(full.height*.112));
  const sw=Math.min(side,full.width-sx),sh=Math.min(side,full.height-sy);
  const c=document.createElement("canvas");
  c.width=96;c.height=96;
  const ctx=c.getContext("2d",{willReadFrequently:true});
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(full,sx,sy,sw,sh,0,0,c.width,c.height);
  return c;
}
function tooltipScreenshotTitleCrop(full){
  const sx=0;
  const sy=Math.max(0,Math.round(full.height*.028));
  const sw=Math.max(1,Math.round(full.width*.82));
  const sh=Math.max(40,Math.round(full.height*.18));
  const c=document.createElement("canvas");
  c.width=Math.max(600,sw*3);c.height=Math.max(120,sh*3);
  c.getContext("2d",{willReadFrequently:true}).drawImage(full,sx,sy,sw,Math.min(sh,full.height-sy),0,0,c.width,c.height);
  return c;
}
function preprocessScreenshotTitle(src,mode="neutral"){
  const c=cloneCanvas(src);
  const ctx=c.getContext("2d",{willReadFrequently:true});
  const img=ctx.getImageData(0,0,c.width,c.height),d=img.data;
  let mean=0;for(let i=0;i<d.length;i+=4)mean+=(.299*d[i]+.587*d[i+1]+.114*d[i+2]);
  mean/=Math.max(1,d.length/4);
  for(let i=0;i<d.length;i+=4){
    const r=d[i],g=d[i+1],b=d[i+2];
    let gray=.299*r+.587*g+.114*b;
    if(mode==="white-mask"){
      const sat=Math.max(r,g,b)-Math.min(r,g,b);
      const bright=gray>Math.max(112,mean*.95);
      gray=(bright&&sat<105)?0:255; // black text on white
    }else if(mode==="contrast"){
      gray=(gray-mean)*2.15+155;
      gray=255-Math.max(0,Math.min(255,gray));
    }else{
      gray=255-Math.max(0,Math.min(255,(gray-mean)*1.65+150));
    }
    d[i]=d[i+1]=d[i+2]=gray;d[i+3]=255;
  }
  ctx.putImageData(img,0,0);return c;
}
async function recognizeTooltipScreenshotName(worker,full){
  const title=tooltipScreenshotTitleCrop(full);
  const variants=[
    {label:"white-mask",canvas:preprocessScreenshotTitle(title,"white-mask")},
    {label:"contrast",canvas:preprocessScreenshotTitle(title,"contrast")},
    {label:"neutral",canvas:preprocessScreenshotTitle(title,"neutral")}
  ];
  let best={match:null,text:"",confidence:0,variant:"",score:-1};
  for(const variant of variants){
    try{
      const result=await worker.recognize(variant.canvas);
      const text=(result.data.text||"").trim();
      const conf=Number(result.data.confidence)||0;
      const match=matchTooltipMaterial(text);
      const score=(match?.score||0)+conf/500+(match?.exact?.18:0);
      if(score>best.score)best={match,text,confidence:conf,variant:variant.label,score};
    }catch(err){console.warn("screenshot title OCR",err)}
  }
  return best;
}
function screenshotQueueReviewCount(){return screenshotLearningQueue.filter(x=>x.status==="review").length}
function updateScreenshotLearningUi(message=""){
  const learned=document.querySelector("#screenshotLearnedCount");
  const imported=document.querySelector("#screenshotImportedCount");
  const review=document.querySelector("#screenshotReviewCount");
  const stateEl=document.querySelector("#screenshotLearningState");
  const summary=document.querySelector("#screenshotQueueSummary");
  if(learned)learned.textContent=`${learnedMaterialCount()}/${rawNames.length}`;
  if(imported)imported.textContent=screenshotLearningImported;
  if(review)review.textContent=screenshotQueueReviewCount();
  if(stateEl)stateEl.textContent=message||(screenshotLearningBusy?"Reading screenshots…":"Add one or many BDO tooltip screenshots.");
  if(summary){
    const learnedRows=screenshotLearningQueue.filter(x=>x.status==="learned").length;
    const reviews=screenshotQueueReviewCount();
    summary.textContent=screenshotLearningQueue.length?`${learnedRows} learned · ${reviews} review`:`No screenshots yet`;
  }
  renderScreenshotLearningQueue();
  renderLearningStatus();
}
function renderScreenshotLearningQueue(){
  const list=document.querySelector("#screenshotLearningList");
  if(!list)return;
  if(!screenshotLearningQueue.length){list.innerHTML='<div class="screenshot-learning-empty">No tooltip screenshots imported yet.</div>';return}
  const options=rawNames.map(name=>`<option value="${screenshotEscapeHtml(name)}">${screenshotEscapeHtml(name)}</option>`).join("");
  list.innerHTML=screenshotLearningQueue.map((row,i)=>{
    const cls=row.status==="learned"?"learned":(row.status==="review"?"review":"working");
    const badge=row.status==="learned"?"✓ LEARNED":(row.status==="review"?"REVIEW":"READING…");
    const conf=row.nameScore!=null?`${Math.round(row.nameScore*100)}% name`:"—";
    return `<div class="screenshot-learning-row ${cls}">
      <img class="screenshot-learning-thumb" src="${row.thumbUrl||row.iconUrl||""}" alt="">
      <div class="screenshot-learning-info">
        <strong>${screenshotEscapeHtml(row.fileName)}</strong>
        <small>${screenshotEscapeHtml(row.ocrText||"No OCR text yet").slice(0,120)}</small>
        <span>${conf}${row.ocrVariant?` · ${screenshotEscapeHtml(row.ocrVariant)}`:""}</span>
      </div>
      <div class="screenshot-learning-assign">
        <select data-screenshot-name="${i}"><option value="">— Select material —</option>${options}</select>
        <div class="screenshot-learning-actions">
          <button class="ghost-btn" data-screenshot-learn="${i}" ${row.status==="learned"?"disabled":""}>Learn</button>
          <button class="ghost-btn" data-screenshot-remove="${i}">Remove</button>
        </div>
      </div>
      <span class="screenshot-learning-badge ${cls}">${badge}</span>
    </div>`;
  }).join("");
  list.querySelectorAll("[data-screenshot-name]").forEach(sel=>{
    const i=Number(sel.dataset.screenshotName);sel.value=screenshotLearningQueue[i]?.proposedName||"";
    sel.onchange=e=>{if(screenshotLearningQueue[i]){screenshotLearningQueue[i].proposedName=e.target.value||null;screenshotLearningQueue[i].status="review";updateScreenshotLearningUi("Material changed · click Learn to save this screenshot.")}};
  });
  list.querySelectorAll("[data-screenshot-learn]").forEach(btn=>btn.onclick=()=>{
    const i=Number(btn.dataset.screenshotLearn),row=screenshotLearningQueue[i];
    if(!row?.proposedName||!row?.descriptor)return;
    rememberAdaptiveIcon(row.proposedName,row.descriptor);
    row.status="learned";row.learnedName=row.proposedName;
    updateScreenshotLearningUi(`${row.proposedName} learned from screenshot ✓`);
    const status=document.querySelector("#ocrStatus");if(status){status.className="ocr-status ok";status.textContent=`Screenshot learned: ${row.proposedName}.`}
  });
  list.querySelectorAll("[data-screenshot-remove]").forEach(btn=>btn.onclick=()=>{
    screenshotLearningQueue.splice(Number(btn.dataset.screenshotRemove),1);updateScreenshotLearningUi();
  });
}
function clearScreenshotLearningQueue(){
  screenshotLearningQueue=[];screenshotLearningImported=0;updateScreenshotLearningUi("Screenshot queue cleared. Trusted learned templates were kept.");
}
async function processTooltipScreenshotFiles(files){
  const items=[...(files||[])].filter(f=>f?.type?.startsWith("image/"));
  if(!items.length)return;
  if(screenshotLearningBusy)return;
  screenshotLearningBusy=true;
  const panel=document.querySelector("#screenshotLearningPanel");if(panel)panel.open=true;
  updateScreenshotLearningUi(`Preparing ${items.length} screenshot(s)…`);
  const status=document.querySelector("#ocrStatus");
  if(status){status.className="ocr-status";status.textContent=`Screenshot Learning: reading ${items.length} tooltip screenshot(s)…`}
  let worker=null;
  try{
    if(!window.Tesseract?.createWorker)throw new Error("Tesseract OCR is unavailable");
    worker=await Tesseract.createWorker("eng");
    try{await worker.setParameters({preserve_interword_spaces:"1",tessedit_pageseg_mode:"11"})}catch{}
    let learnedNow=0,reviewNow=0;
    for(let idx=0;idx<items.length;idx++){
      const file=items[idx];
      updateScreenshotLearningUi(`Reading ${idx+1}/${items.length}: ${file.name}`);
      const bitmap=await createImageBitmap(file);
      const full=screenshotCanvasFromBitmap(bitmap);bitmap.close?.();
      const thumb=screenshotThumbCanvas(full);
      const icon=tooltipScreenshotIconCanvas(full);
      const descriptor=iconDescriptorFromCanvas(icon);
      const result=await recognizeTooltipScreenshotName(worker,full);
      const match=result.match;
      const autoSafe=!!match&&(match.exact||match.score>=.84)&&result.confidence>=24;
      const row={
        id:`ss-${Date.now()}-${idx}`,
        fileName:file.name||`screenshot-${idx+1}`,
        thumbUrl:thumb.toDataURL("image/jpeg",.72),
        iconUrl:icon.toDataURL("image/png"),
        descriptor,
        proposedName:match?.name||null,
        learnedName:null,
        nameScore:match?.score||0,
        ocrConfidence:result.confidence,
        ocrVariant:result.variant,
        ocrText:result.text,
        status:autoSafe?"learned":"review"
      };
      if(autoSafe){
        rememberAdaptiveIcon(match.name,descriptor);row.learnedName=match.name;learnedNow++;
      }else reviewNow++;
      screenshotLearningQueue.unshift(row);screenshotLearningImported++;
      updateScreenshotLearningUi(autoSafe?`${match.name} learned ✓`:`${file.name}: needs review`);
    }
    if(status){
      status.className=reviewNow?"ocr-status warn":"ocr-status ok";
      status.textContent=`Screenshot Learning done · ${learnedNow} learned automatically · ${reviewNow} need review.`;
    }
  }catch(err){
    console.error(err);
    if(status){status.className="ocr-status warn";status.textContent=`Screenshot Learning failed: ${err.message}`}
    updateScreenshotLearningUi(`Import failed · ${err.message}`);
  }finally{
    if(worker){try{await worker.terminate()}catch{}}
    screenshotLearningBusy=false;updateScreenshotLearningUi();
    const input=document.querySelector("#tooltipScreenshotInput");if(input)input.value="";
  }
}

function hoverHighlightScore(gridCanvas,row,cols=9,rows=10){
  if(!gridCanvas||row?.gridCol==null||row?.gridRow==null)return 0;
  const bounds={x:0,y:0,w:gridCanvas.width,h:gridCanvas.height};
  const g=cellGeometry(bounds,row.gridCol,row.gridRow,cols,rows);
  const ctx=gridCanvas.getContext("2d",{willReadFrequently:true});
  const x0=Math.max(0,Math.floor(g.x)),y0=Math.max(0,Math.floor(g.y));
  const x1=Math.min(gridCanvas.width,Math.ceil(g.x+g.w)),y1=Math.min(gridCanvas.height,Math.ceil(g.y+g.h));
  const cw=Math.max(1,x1-x0),ch=Math.max(1,y1-y0);
  const d=ctx.getImageData(x0,y0,cw,ch).data;
  const bw=Math.max(1,Math.round(Math.min(cw,ch)*.11));
  let hit=0,total=0;
  const sample=(x,y)=>{
    if(x<0||y<0||x>=cw||y>=ch)return;
    const k=(y*cw+x)*4,r=d[k],gg=d[k+1],b=d[k+2];
    const warm=r>125&&gg>88&&r>b*1.35&&gg>b*1.15;
    const bright=(r+gg+b)/3>175;
    if(warm||bright)hit++;total++;
  };
  const step=Math.max(1,Math.round(Math.min(cw,ch)/16));
  for(let x=0;x<cw;x+=step){for(let k=0;k<bw;k+=Math.max(1,Math.floor(bw/2))){sample(x,k);sample(x,ch-1-k)}}
  for(let y=0;y<ch;y+=step){for(let k=0;k<bw;k+=Math.max(1,Math.floor(bw/2))){sample(k,y);sample(cw-1-k,y)}}
  return total?hit/total:0;
}
function associateTooltipMaterial(name,rows,gridCanvas){
  const scored=[];
  for(const row of rows){
    if(row.blank)continue;
    const cand=row.liveRanked?.find(x=>x.name===name);
    const materialScore=cand?.score||0;
    const hover=hoverHighlightScore(gridCanvas,row,9,10);
    // Tooltip gives us the label; highlight is the strongest slot-location signal.
    const combined=materialScore*.42+Math.min(1,hover*4.8)*.58;
    scored.push({row,score:materialScore,hover,combined});
  }
  scored.sort((a,b)=>b.combined-a.combined);
  const top=scored[0],second=scored[1];
  if(!top)return null;
  const hoverSorted=[...scored].sort((a,b)=>b.hover-a.hover);
  const hoverTop=hoverSorted[0],hoverSecond=hoverSorted[1];
  const hoverGap=(hoverTop?.hover||0)-(hoverSecond?.hover||0);

  // If BDO visibly highlights one slot, trust that position even when the generic
  // icon classifier is weak (the whole point of tooltip learning is to fix it).
  if(hoverTop && hoverTop.hover>=.052 && hoverGap>=.008){
    const secondMat=scored.find(x=>x.row!==hoverTop.row)?.score||0;
    return {row:hoverTop.row,score:hoverTop.score,gap:Math.max(0,hoverTop.score-secondMat),hover:hoverTop.hover,combined:hoverTop.combined,combinedGap:hoverGap,via:"hover"};
  }

  const combinedGap=top.combined-(second?.combined||0);
  if(top.hover<.032 && top.score<.34)return null;
  return {row:top.row,score:top.score,gap:Math.max(0,top.score-(second?.score||0)),hover:top.hover,combined:top.combined,combinedGap,via:"combined"};
}
function removePendingForLearnedName(name,desc){
  const list=livePendingSamples[name];if(!Array.isArray(list)||!list.length)return;
  livePendingSamples[name]=list.filter(x=>learnedDescriptorSimilarity(desc,x?.desc||null)<.90);
  if(!livePendingSamples[name].length)delete livePendingSamples[name];
  saveLivePendingSamples();
}
async function scanLiveTooltip(frame,rows,gridCanvas,{force=false}={}){
  if(!liveLearning.active||liveLearning.tooltipBusy)return;
  const now=Date.now();
  if(!force&&now-liveLearning.lastTooltipAt<LIVE_TOOLTIP_MS)return;
  liveLearning.lastTooltipAt=now;
  liveLearning.tooltipBusy=true;
  try{
    const regions=tooltipCropCanvases(frame.fullCanvas,frame.gridRect);
    if(!regions.length)return;
    const fingerprint=tooltipFingerprint(regions);
    const change=tooltipFingerprintDistance(fingerprint,liveLearning.lastTooltipFingerprint);
    const stable=!!liveLearning.lastTooltipFingerprint && change<LIVE_TOOLTIP_CHANGE_THRESHOLD;
    liveLearning.lastTooltipFingerprint=fingerprint;

    // v17.2 stopped here forever after one failed OCR on a stationary tooltip.
    // v17.3 retries a held tooltip every LIVE_TOOLTIP_RETRY_MS until it is learned.
    const retryDue=now-liveLearning.lastTooltipOcrAt>=LIVE_TOOLTIP_RETRY_MS;
    if(!force&&stable&&!retryDue){
      setLiveTooltipStatus(`Tooltip: holding… retry ${Math.max(0,Math.ceil((LIVE_TOOLTIP_RETRY_MS-(now-liveLearning.lastTooltipOcrAt))/100)/10)}s`);
      return;
    }

    const worker=await ensureLiveTooltipWorker();
    if(!worker){setLiveTooltipStatus("Tooltip OCR unavailable","warn");return}
    liveLearning.lastTooltipOcrAt=now;
    liveLearning.tooltipRetryCount=(liveLearning.tooltipRetryCount||0)+1;
    setLiveTooltipStatus(`Tooltip: reading #${liveLearning.tooltipRetryCount}…`);

    let best=null;
    for(const region of regions){
      if(!liveLearning.active)return;
      try{
        const result=await worker.recognize(region.canvas);
        const text=result.data?.text||"";
        const match=matchTooltipMaterial(text);
        if(match){
          const ocrConf=n(result.data?.confidence)||0;
          const candidate={...match,region:region.label,text,ocrConfidence:ocrConf};
          if(!best || candidate.score>best.score || (candidate.score===best.score&&ocrConf>best.ocrConfidence)) best=candidate;
          // Exact name from a compact region is enough; don't waste more OCR passes.
          if(best.exact && best.ocrConfidence>=35)break;
        }
      }catch(err){console.warn("tooltip OCR",err)}
    }

    if(!best){
      liveLearning.lastTooltipResult="miss";
      setLiveTooltipStatus(stable?"Tooltip: OCR miss · retrying while held…":"Tooltip: no library item · keep hovering");
      return;
    }

    liveLearning.lastTooltipResult=best.name;
    const assoc=associateTooltipMaterial(best.name,rows,gridCanvas);
    if(!assoc){
      setLiveTooltipStatus(`Tooltip: ${best.name} ✓ name · finding hovered slot…`,"warn");
      return;
    }
    const desc=assoc.row.descriptorVariants?.[0]||assoc.row.descriptor;
    if(!desc)return;

    // Exact tooltip text is ground truth. A visible hover highlight can now learn
    // immediately even when the old icon classifier score is mediocre.
    const instantLabel=best.exact||best.score>=.90;
    const safeSlot=assoc.hover>=.045 || assoc.combinedGap>=.018 || assoc.score>=.43;
    if(instantLabel&&safeSlot){
      const before=adaptiveSampleCount();
      rememberAdaptiveIcon(best.name,desc);
      const learnedNow=adaptiveSampleCount()>before;
      removePendingForLearnedName(best.name,desc);
      if(learnedNow){liveLearning.promotedThisRun++;liveLearning.tooltipLearnedThisRun++}
      updateLiveLearningUi(`Grid ${liveLearning.lastGridFit}% · tooltip ${best.name}`);
      setLiveTooltipStatus(`Tooltip: ${best.name} ✓ ${learnedNow?"LEARNED":"already known"} · ${assoc.via||"slot"}`,"ok");
      return;
    }

    // Fuzzy label/slot: add evidence immediately so Learning Status visibly changes.
    const evidence=registerLiveEvidence(best.name,desc,{score:Math.max(.42,assoc.score),margin:Math.max(.012,assoc.gap),source:"tooltip",labelConfidence:best.score});
    setLiveTooltipStatus(`Tooltip: ${best.name}${evidence.promoted?" ✓ learned":" · PENDING " + evidence.hits + " hit(s)"}`,evidence.promoted?"ok":"");
  }finally{
    liveLearning.tooltipBusy=false;
  }
}
function cropCurrentGridFromFull(full,rect){
  if(!full||!rect)return null;
  const x=Math.max(0,Math.floor(rect.x)),y=Math.max(0,Math.floor(rect.y));
  const w=Math.min(full.width-x,Math.max(1,Math.floor(rect.w))),h=Math.min(full.height-y,Math.max(1,Math.floor(rect.h)));
  const c=document.createElement("canvas");c.width=w;c.height=h;
  c.getContext("2d",{willReadFrequently:true}).drawImage(full,x,y,w,h,0,0,w,h);
  return c;
}
async function processFastTooltipWatcher(){
  if(!liveLearning.active||liveLearning.tooltipBusy||!liveLearning.lastFrame||!liveLearning.lastRows?.length)return;
  const video=document.querySelector("#screenVideo");
  if(!video||!video.videoWidth||!video.videoHeight)return;
  const full=canvasFromVideoFrame(video);
  const frame={...liveLearning.lastFrame,fullCanvas:full};
  const gridCanvas=cropCurrentGridFromFull(full,frame.gridRect)||liveLearning.lastGridCanvas;
  await scanLiveTooltip(frame,liveLearning.lastRows,gridCanvas);
}
function scheduleTooltipWatcher(delay=LIVE_TOOLTIP_MS){
  clearTimeout(liveLearning.tooltipLoop);
  if(!liveLearning.active)return;
  liveLearning.tooltipLoop=setTimeout(async()=>{
    try{await processFastTooltipWatcher()}catch(err){console.warn("fast tooltip watcher",err)}
    scheduleTooltipWatcher();
  },delay);
}
async function processLiveLearningFrame(){
  if(!liveLearning.active||liveLearning.processing)return;
  liveLearning.processing=true;
  try{
    await ensureRuntimeIconLibrary();
    const frame=await extractLiveGridFrame();
    if(!liveLearning.active)return;
    liveLearning.frameCount++;
    if(!frame){
      liveLearning.lastGridFit=0;updateLiveLearningUi("Storage grid not found · keep Storage visible");return;
    }
    liveLearning.lastGridFit=frame.fit.pct;
    if(frame.fit.pct<48){updateLiveLearningUi(`Grid ${frame.fit.pct}% · waiting for a cleaner frame`);return}

    // Keep the newest stable grid available for Quick Scan without interrupting the stream.
    gridSnapMeta=frame.meta;gridCropLocked=true;currentStorageImageFile=frame.file;
    const useBtn=document.querySelector("#useCropBtn");if(useBtn)useBtn.disabled=false;
    updateGridFitBadge();
    const canvas=await getRawStorageCanvas(frame.file);
    const cols=Math.max(1,n(document.querySelector("#iconGridCols")?.value)||9),rowsN=Math.max(1,n(document.querySelector("#iconGridRows")?.value)||10);
    const rows=buildIconGridRows(canvas,cols,rowsN);
    let strong=0,promoted=0;
    for(const row of rows){
      if(row.blank||!(row.descriptorVariants?.length||row.descriptor))continue;
      const ranked=rankIconMatches(row.descriptorVariants?.length?row.descriptorVariants:row.descriptor);
      row.liveRanked=ranked;
      const top=ranked[0],second=ranked[1];if(!top)continue;
      const margin=top.score-(second?.score||0);
      const families=familyScoresFromRanked(ranked),familyGap=(families[0]?.score||0)-(families[1]?.score||0);
      const safe=top.score>=.80 && margin>=.026 && familyGap>=.012;
      if(safe){
        strong++;
        const ev=registerLiveEvidence(top.name,row.descriptorVariants?.[0]||row.descriptor,{score:top.score,margin,source:"consensus"});
        if(ev.promoted)promoted++;
      }
    }
    if(liveLearning.frameCount%3===1){
      try{await renderLockedGridPreview(frame.file)}catch{}
      updateSelectedImagePreview(frame.file);
    }
    liveLearning.lastFrame=frame;
    liveLearning.lastRows=rows;
    liveLearning.lastGridCanvas=canvas;
    updateLiveLearningUi(`Grid ${frame.fit.pct}% · ${strong} stable candidate(s)${promoted?` · +${promoted} learned`:""}`);
  }catch(err){
    console.error("live learning frame",err);
    updateLiveLearningUi(`Live frame error · ${err.message}`);
  }finally{
    liveLearning.processing=false;
  }
}
function scheduleNextLiveFrame(delay=LIVE_SAMPLE_MS){
  clearTimeout(liveLearning.timer);
  if(!liveLearning.active)return;
  liveLearning.timer=setTimeout(async()=>{
    await processLiveLearningFrame();
    scheduleNextLiveFrame();
  },delay);
}
async function stopLiveLearning(showStatus=true){
  liveLearning.active=false;
  clearTimeout(liveLearning.timer);liveLearning.timer=null;
  clearTimeout(liveLearning.tooltipLoop);liveLearning.tooltipLoop=null;
  liveLearning.tooltipBusy=false;
  if(liveLearning.tooltipWorker){
    try{await liveLearning.tooltipWorker.terminate()}catch{}
    liveLearning.tooltipWorker=null;
  }
  stopScreenCapture();
  updateLiveLearningUi();
  const status=document.querySelector("#ocrStatus");
  if(status&&showStatus){
    status.className="ocr-status ok";
    status.textContent=`Live Learning stopped · ${liveLearning.frameCount} frame(s) · ${liveLearning.promotedThisRun} trusted sample(s) learned. Last stable grid stays ready for Quick Scan+.`;
  }
}
async function startLiveLearning(){
  const status=document.querySelector("#ocrStatus"),box=document.querySelector("#screenCaptureBox"),video=document.querySelector("#screenVideo"),editor=document.querySelector("#cropEditor"),info=document.querySelector("#screenCaptureInfo");
  if(!navigator.mediaDevices?.getDisplayMedia){
    if(status){status.className="ocr-status warn";status.textContent="Live screen learning needs Screen Capture API. Open through START_LOCALHOST.bat if the browser blocks it."}return;
  }
  try{
    if(liveLearning.active){await stopLiveLearning();return}
    stopScreenCapture();resetCropEditor();
    const stream=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:{ideal:12,max:20}},audio:false});
    currentScreenStream=stream;
    liveLearning.active=true;liveLearning.processing=false;liveLearning.frameCount=0;liveLearning.lastTooltipAt=0;liveLearning.lastGridFit=0;liveLearning.promotedThisRun=0;liveLearning.tooltipLearnedThisRun=0;
    liveLearning.lastFrame=null;liveLearning.lastRows=null;liveLearning.lastGridCanvas=null;liveLearning.lastTooltipFingerprint=null;liveLearning.lastTooltipOcrAt=0;liveLearning.lastTooltipResult="";liveLearning.tooltipRetryCount=0;liveLearning.tooltipBusy=false;
    const track=stream.getVideoTracks()[0];
    track.addEventListener("ended",()=>{if(liveLearning.active)stopLiveLearning(false)});
    video.srcObject=stream;video.hidden=false;if(editor)editor.hidden=true;if(box)box.hidden=false;
    await new Promise((resolve,reject)=>{
      if(video.readyState>=1&&video.videoWidth>0)return resolve();
      const timer=setTimeout(()=>reject(new Error("Timed out waiting for live screen frames")),8000);
      video.onloadedmetadata=()=>{clearTimeout(timer);resolve()};
    });
    await video.play();
    const settings=track.getSettings?.()||{};
    if(info)info.textContent=`LIVE · ${settings.width||video.videoWidth}×${settings.height||video.videoHeight} · INSTANT TOOLTIP LEARN · hover an item until its tooltip appears.`;
    if(status){status.className="ocr-status ok";status.textContent="Instant Tooltip Learning started. Hover any target material in BDO; if its tooltip name exists in the 50-item library, the icon is learned immediately."}
    updateLiveLearningUi("Finding Storage grid… · tooltip watcher starts automatically");setLiveTooltipStatus("Tooltip FAST: waiting for grid");
    scheduleNextLiveFrame(350);
    scheduleTooltipWatcher(900);
  }catch(err){
    console.error(err);liveLearning.active=false;stopScreenCapture();updateLiveLearningUi();
    if(status){status.className="ocr-status warn";status.textContent=`Live Learning could not start: ${err.message}`}
  }
}

function loadState(){
  try{
    const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||"null");
    if(!saved) return clone(defaults);
    return {
      ...clone(defaults), ...saved,
      draughtStock:{...defaults.draughtStock,...(saved.draughtStock||{})},
      draughtPrices:{...defaults.draughtPrices,...(saved.draughtPrices||{})},
      elixirs:{...clone(defaults.elixirs),...(saved.elixirs||{})},
      elixirPrices:{...defaults.elixirPrices,...(saved.elixirPrices||{})},
      raw:{...clone(defaults.raw),...(saved.raw||{})}
    };
  }catch{return clone(defaults)}
}
function saveState(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}catch(err){console.warn("state save unavailable",err)}}
const n=v=>Number(v)||0;
const ceil=v=>Math.ceil(v);
const fmt=v=>Math.round(n(v)).toLocaleString("en-US");
const money=v=>`${fmt(v)} silver`;


function normalizeName(str){
  return String(str||"")
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .replace(/[^a-z0-9]+/g," ")
    .replace(/\s+/g," ")
    .trim();
}
function tokenSet(str){
  return new Set(normalizeName(str).split(" ").filter(Boolean));
}
function scoreName(line,candidate){
  const a=tokenSet(line), b=tokenSet(candidate);
  if(!a.size||!b.size) return 0;
  let intersection=0;
  for(const t of a) if(b.has(t)) intersection++;
  const union=new Set([...a,...b]).size;
  let score=intersection/Math.max(1,union);

  // Bonus for candidate appearing as substring after normalization.
  const nl=normalizeName(line), nc=normalizeName(candidate);
  if(nl.includes(nc) || nc.includes(nl)) score=Math.max(score,0.92);
  return score;
}
function normalizeOcrNumberToken(raw){
  let s=String(raw||"").trim().replace(/\s+/g,"").replace(/[’'`]/g,"");
  if(!s) return "";
  let suffix="";
  if(/[kKmMbB]$/.test(s)){
    suffix=s.slice(-1).toLowerCase();
    s=s.slice(0,-1);
  }
  s=s
    .replace(/[oOQqDd]/g,"0")
    .replace(/[iIlL|!]/g,"1")
    .replace(/[sS]/g,"5")
    .replace(/[gG]/g,"9")
    .replace(/[zZ]/g,"2")
    .replace(/[bB]/g,"8")
    .replace(/[^0-9.,]/g,"");

  // Keep only the first decimal mark.
  const firstDot=s.search(/[.,]/);
  if(firstDot!==-1){
    const head=s.slice(0,firstDot+1);
    const tail=s.slice(firstDot+1).replace(/[.,]/g,"");
    s=head+tail;
  }

  // OCR often drops the decimal in compact numbers: 1779K -> 177.9K.
  if(suffix && !/[.,]/.test(s) && s.length>=4 && s.length<=5){
    s=s.slice(0,-1)+"."+s.slice(-1);
  }
  return s+suffix;
}
function parseCompactNumber(raw){
  let s=normalizeOcrNumberToken(raw).toLowerCase();
  if(!s) return null;
  let mult=1;
  if(s.endsWith("k")){mult=1e3;s=s.slice(0,-1)}
  else if(s.endsWith("m")){mult=1e6;s=s.slice(0,-1)}
  else if(s.endsWith("b")){mult=1e9;s=s.slice(0,-1)}

  if(mult===1){
    s=s.replace(/[,.]/g,"");
  }else{
    s=s.replace(",",".").replace(/[^0-9.]/g,"");
    // More than one dot survived: keep the first one only.
    const idx=s.indexOf(".");
    if(idx!==-1) s=s.slice(0,idx+1)+s.slice(idx+1).replace(/\./g,"");
  }
  if(!s || !/[0-9]/.test(s)) return null;
  const val=Number(s);
  return Number.isFinite(val) ? Math.round(val*mult) : null;
}
function extractNumbersFromLine(line){
  const tokens=String(line||"").match(/[0-9OoQqDdIiLlSsBbGgZz.,'`|!]+(?:\s*[kKmMbB])?/g)||[];
  return tokens.map(parseCompactNumber).filter(v=>v!==null && v>=0);
}
function parseBestQuantityText(raw){
  const tokens=String(raw||"").match(/[0-9OoQqDdIiLlSsBbGgZz.,'`|!]+(?:\s*[kKmMbB])?/g)||[];
  let best={qty:0,token:"",score:-1};
  for(const token of tokens){
    const norm=normalizeOcrNumberToken(token);
    const qty=parseCompactNumber(norm);
    if(qty===null || qty<0) continue;
    let score=0;
    if(/[kKmM]$/.test(norm)) score+=0.35;
    if(/[.,]/.test(norm)) score+=0.15;
    if(qty>0) score+=0.2;
    if(qty>=1 && qty<=2147483647) score+=0.2;
    if(qty>=1000) score+=0.05;
    if(qty<=999999999) score+=0.05;
    if(score>best.score) best={qty,token:norm,score};
  }
  return best;
}
function bestMaterialForLine(line){
  let best=null,bestScore=0;
  for(const name of scanCandidateNames()){
    const score=scoreName(line,name);
    if(score>bestScore){bestScore=score;best=name}
  }
  return {best,bestScore};
}
function parseOcrText(text){
  const status=document.querySelector("#ocrStatus");
  const lines=String(text||"").split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
  const rows=[];

  for(const line of lines){
    const numbers=extractNumbersFromLine(line);
    if(!numbers.length) continue;

    const qty=Math.max(...numbers);
    const {best,bestScore}=bestMaterialForLine(line);

    rows.push({
      source:line,
      matched:bestScore>=0.40?best:null,
      qty,
      confidence:bestScore
    });
  }

  // If OCR returned a wall of numbers without recognizable material names,
  // keep quantities as unassigned rows rather than silently returning nothing.
  if(rows.length===0){
    const nums=extractNumbersFromLine(text);
    for(const qty of nums.slice(0,100)){
      rows.push({source:String(qty),matched:null,qty,confidence:0});
    }
  }

  // If a line had multiple compact quantities and no material text, expose them too.
  const namedCount=rows.filter(r=>r.matched).length;
  if(namedCount===0){
    const allNums=(String(text||"").match(/\d+(?:[.,]\d+)?\s*[kKmMbB]?/g)||[])
      .map(parseCompactNumber)
      .filter(v=>v!==null && v>=0);

    // Use quantities in OCR order; remove exact adjacent duplicates only.
    const clean=[];
    for(const q of allNums){
      if(clean.length===0 || clean[clean.length-1]!==q) clean.push(q);
    }
    if(clean.length){
      ocrMatches=clean.slice(0,80).map((qty,i)=>({
        source:`Detected quantity #${i+1}`,
        matched:null,
        qty,
        confidence:0
      }));
    }else{
      ocrMatches=[];
    }
  }else{
    // Dedupe named matches; keep best confidence.
    const map=new Map();
    const unassigned=[];
    for(const row of rows){
      if(row.matched){
        const old=map.get(row.matched);
        if(!old || row.confidence>old.confidence) map.set(row.matched,row);
      }else{
        unassigned.push(row);
      }
    }
    ocrMatches=[...map.values(),...unassigned.slice(0,30)];
  }

  renderOcrMatches();

  if(!ocrMatches.length){
    if(status){
      status.className="ocr-status warn";
      status.textContent="Parse finished, but no usable quantities were found.";
    }
  }else if(ocrMatches.some(r=>r.matched)){
    if(status){
      const named=ocrMatches.filter(r=>r.matched).length;
      status.className="ocr-status ok";
      status.textContent=`Parsed ${ocrMatches.length} row(s); ${named} material name(s) matched automatically. Review the table, then Apply Matches.`;
    }
  }else{
    if(status){
      status.className="ocr-status warn";
      status.textContent=`Detected ${ocrMatches.length} quantity value(s), but no material names. Choose materials from the dropdowns, then Apply Matches.`;
    }
  }
}
function renderOcrMatches(){
  const summary=document.querySelector("#ocrMatchSummary");
  const table=document.querySelector("#ocrMatchTable");
  if(!summary||!table)return;
  if(!ocrMatches.length){summary.textContent="No parsed / scanned rows yet.";table.innerHTML="";return}
  const assigned=ocrMatches.filter(r=>r.matched).length;
  const ambiguous=ocrMatches.filter(r=>r.ambiguous).length;
  const blanks=ocrMatches.filter(r=>r.blank).length;
  const blocked=ocrMatches.filter(r=>r.duplicateBlocked).length;
  const review=ocrMatches.filter(r=>!r.blank && (r.ambiguous || !r.matched || r.duplicateBlocked)).length;
  const qtyRead=ocrMatches.filter(r=>!r.blank && r.qtyAccepted && n(r.qty)>0).length;
  const qtyReview=ocrMatches.filter(r=>!r.blank && r.qtyScanned && !r.qtyAccepted).length;
  summary.innerHTML=`<strong>${ocrMatches.length}</strong> slots · <strong>${assigned}</strong> matched · <strong>${blanks}</strong> blank · <strong>${ambiguous}</strong> ambiguous · <strong>${review}</strong> item review · <strong>${qtyRead}</strong> qty read${qtyReview?` · <strong>${qtyReview}</strong> qty review`:""}`;
  const options=scanCandidateNames().map(name=>`<option value="${name}">${name}</option>`).join("");
  table.innerHTML=`<thead><tr><th>Slot</th><th>Detected</th><th>Template Top 1 / Top 2</th><th>Quantity</th><th>Template</th><th>Qty OCR v2</th></tr></thead><tbody>${
    ocrMatches.map((m,i)=>{
      const conf=n(m.iconConfidence||m.confidence);
      const confClass=conf>=.86?"icon-confidence-high":(conf>=.70?"icon-confidence-mid":"icon-confidence-low");
      const crop=m.cropUrl?`<img class="icon-crop-preview" src="${m.cropUrl}" title="Calibrated icon crop">`:"";
      const ref=m.refIcon?`<img class="ref-icon-preview" src="${m.refIcon}" title="Built-in reference">`:"";
      let badge="";
      if(m.blank)badge=`<span class="blank-badge">EMPTY</span>`;
      else if(m.duplicateBlocked)badge=`<span class="duplicate-badge">REVIEW</span>`;
      else if(m.ambiguous)badge=`<span class="ambiguous-badge">AMBIGUOUS</span>`;
      else if(m.builtin)badge=`<span class="unique-badge">LIBRARY</span>`;
      const candidateText=(m.candidates||[]).length?(()=>{const a=m.candidates[0],b=m.candidates[1];const gap=(n(a?.score)-n(b?.score))*100;return `<div class="candidate-list exact-candidate-list"><strong>Top 1 · ${a?.name||"—"} ${(n(a?.score)*100).toFixed(1)}%</strong>${b?`<br>Top 2 · ${b.name} ${(n(b.score)*100).toFixed(1)}%`:""}<br><span class="template-margin">Δ ${gap>=0?"+":""}${gap.toFixed(1)}% · trained ${(n(a?.exact)*100).toFixed(1)}%</span></div>`})():"";
      const stat=m.fgRatio!=null?`<div class="cell-stat">content ${(m.fgRatio*100).toFixed(0)}%${m.exactTemplateScore?` · trained ${(n(m.exactTemplateScore)*100).toFixed(0)}%`:""}</div>`:"";
      const qtyValue=m.qtyAccepted&&n(m.qty)>0?String(Math.round(n(m.qty))):"";
      const qtyCandidate=n(m.qtyCandidate)>0?Math.round(n(m.qtyCandidate)):0;
      const qtyRawSafe=String(m.qtyRaw||"").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\n/g," ").slice(0,28);
      const qtyPreview=m.qtyCropUrl?`<img class="qty-crop-preview" src="${m.qtyCropUrl}" title="Quantity crop sent to OCR">`:"";
      let qtyDebug="—";
      if(m.qtyScanned){
        const verdict=m.qtyAccepted?`<span class="qty-read-ok">✓ ${qtyCandidate.toLocaleString("en-US")}</span>`:`<span class="qty-read-review">REVIEW${qtyCandidate?` · ${qtyCandidate.toLocaleString("en-US")}?`:""}</span>`;
        qtyDebug=`<div class="qty-debug-cell">${qtyPreview}<div>${verdict}<small>${qtyRawSafe?`raw “${qtyRawSafe}” · `:""}${Math.round(n(m.qtyConfidence))}% · agree ${n(m.qtyAgreement)}/${n(m.qtyPasses)||4}</small></div></div>`;
      }
      // Detection output rule: only a confident, unambiguous match names the item.
      // Anything ambiguous or unmatched returns "?" instead of a misleading guess.
      const detectedName=m.blank?"—":((m.matched&&!m.ambiguous&&!m.duplicateBlocked)?m.matched:"?");
      const detectedClass=detectedName==="?"?"detected-name detected-unknown":"detected-name detected-known";
      return `<tr class="${m.blank?"ocr-row-blank":(m.ambiguous?"ocr-row-ambiguous":(m.matched?"":"ocr-row-unassigned"))}">
        <td>${m.source}</td><td>${crop}${ref}<div class="${detectedClass}">${detectedName}</div>${stat}</td>
        <td>${badge}<select class="ocr-material-select" data-ocr-material="${i}" ${m.blank?"disabled":""}><option value="">— Unknown / skip —</option>${options}</select>${candidateText}</td>
        <td><input class="ocr-qty-input ${m.qtyAccepted?"qty-cell-good":(m.qtyScanned?"qty-cell-bad":"")}" data-ocr-qty="${i}" type="number" min="0" value="${qtyValue}" placeholder="—" ${m.blank?"disabled":""}></td>
        <td class="${confClass}">${m.blank?"—":(conf?`${(conf*100).toFixed(0)}%`:"manual")}</td>
        <td class="${m.qtyAccepted?"icon-confidence-high":(m.qtyScanned?"icon-confidence-mid":"")}">${m.blank?"—":qtyDebug}</td>
      </tr>`;
    }).join("")}</tbody>`;
  table.querySelectorAll("[data-ocr-material]").forEach(sel=>{
    const i=Number(sel.dataset.ocrMaterial);const mm=ocrMatches[i];sel.value=(mm.matched&&!mm.ambiguous&&!mm.duplicateBlocked)?mm.matched:"";
    sel.onchange=e=>{const picked=e.target.value||null;ocrMatches[i].matched=picked;ocrMatches[i].ambiguous=false;ocrMatches[i].duplicateBlocked=false;ocrMatches[i].confidence=picked?1:0;ocrMatches[i].iconConfidence=picked?1:0;ocrMatches[i].builtin=false;ocrMatches[i].manualCorrection=!!picked;renderOcrMatches()};
  });
  table.querySelectorAll("[data-ocr-qty]").forEach(inp=>{const i=Number(inp.dataset.ocrQty);inp.onchange=e=>{const v=Math.max(0,n(e.target.value));ocrMatches[i].qty=v;ocrMatches[i].qtyAccepted=v>0;ocrMatches[i].qtyScanned=true;ocrMatches[i].qtyConfidence=v>0?100:0;ocrMatches[i].qtyRaw=v>0?"manual":"";renderOcrMatches()}});
}
async function fileToImageBitmap(file){
  return await createImageBitmap(file);
}
async function preprocessOcrImage(file){
  const bitmap=await fileToImageBitmap(file);
  const src=document.createElement("canvas");
  src.width=bitmap.width;src.height=bitmap.height;
  const sctx=src.getContext("2d",{willReadFrequently:true});
  sctx.drawImage(bitmap,0,0);

  const img=sctx.getImageData(0,0,src.width,src.height);
  const d=img.data;
  let minX=src.width,minY=src.height,maxX=-1,maxY=-1;

  // Auto-crop content that differs from a near-white scan background.
  for(let y=0;y<src.height;y++){
    for(let x=0;x<src.width;x++){
      const k=(y*src.width+x)*4;
      const r=d[k],g=d[k+1],b=d[k+2],a=d[k+3];
      const isWhite=r>242&&g>242&&b>242;
      if(a>8 && !isWhite){
        if(x<minX)minX=x;if(x>maxX)maxX=x;
        if(y<minY)minY=y;if(y>maxY)maxY=y;
      }
    }
  }
  if(maxX<minX || maxY<minY){
    minX=0;minY=0;maxX=src.width-1;maxY=src.height-1;
  }

  const pad=8;
  minX=Math.max(0,minX-pad);minY=Math.max(0,minY-pad);
  maxX=Math.min(src.width-1,maxX+pad);maxY=Math.min(src.height-1,maxY+pad);
  const cw=maxX-minX+1,ch=maxY-minY+1;

  const scale=Math.max(2,Math.min(5,1400/Math.max(cw,ch)));
  const out=document.createElement("canvas");
  out.width=Math.max(1,Math.round(cw*scale));
  out.height=Math.max(1,Math.round(ch*scale));
  const octx=out.getContext("2d",{willReadFrequently:true});
  octx.imageSmoothingEnabled=false;
  octx.drawImage(src,minX,minY,cw,ch,0,0,out.width,out.height);

  // OCR-friendly grayscale / contrast.
  const outImg=octx.getImageData(0,0,out.width,out.height);
  const od=outImg.data;
  let lumSum=0,count=0;
  for(let i=0;i<od.length;i+=4){
    lumSum+=(od[i]+od[i+1]+od[i+2])/3;count++;
  }
  const darkBackground=(lumSum/Math.max(1,count))<125;

  for(let i=0;i<od.length;i+=4){
    let gray=0.299*od[i]+0.587*od[i+1]+0.114*od[i+2];
    if(darkBackground) gray=255-gray;
    // Moderate threshold retains digits while reducing icon noise.
    gray=gray>150?255:(gray<65?0:Math.round((gray-65)/(150-65)*255));
    od[i]=od[i+1]=od[i+2]=gray;
    od[i+3]=255;
  }
  octx.putImageData(outImg,0,0);

  const blob=await new Promise(resolve=>out.toBlob(resolve,"image/png",1));
  return {blob,previewUrl:URL.createObjectURL(blob)};
}
async function runOcrFromImage(file){
  const status=document.querySelector("#ocrStatus");
  const textarea=document.querySelector("#ocrText");
  const preview=document.querySelector("#ocrPreview");

  if(!file){
    status.className="ocr-status warn";
    status.textContent="Please choose an image first.";
    return;
  }
  if(!window.Tesseract){
    status.className="ocr-status warn";
    status.textContent="Tesseract.js did not load. Check internet, or paste OCR text manually.";
    return;
  }

  try{
    status.className="ocr-status";
    status.textContent="Preprocessing image (auto-crop + upscale)...";
    const processed=await preprocessOcrImage(file);
    ocrProcessedBlob=processed.blob;
    if(preview){
      preview.hidden=false;
      preview.src=processed.previewUrl;
    }

    status.textContent="Scanning processed image...";
    const result=await Tesseract.recognize(ocrProcessedBlob,"eng",{
      logger:m=>{
        if(m.status){
          const pct=m.progress?` ${(m.progress*100).toFixed(0)}%`:"";
          status.textContent=`${m.status}${pct}`;
        }
      }
    });
    textarea.value=result.data.text||"";
    status.className="ocr-status ok";
    status.textContent="OCR complete. Parsing automatically...";
    parseOcrText(textarea.value);
  }catch(err){
    console.error(err);
    status.className="ocr-status warn";
    status.textContent="OCR failed. You can paste text manually and click Parse Text.";
  }
}
function applyOcrMatches(){
  const assigned=ocrMatches.filter(m=>m.matched&&n(m.qty)>0);
  const status=document.querySelector("#ocrStatus");
  if(!assigned.length){
    status.className="ocr-status warn";
    status.textContent="Nothing to apply yet. Assign at least one item with a quantity in OCR Match Preview.";
    return;
  }
  const replace=document.querySelector("#ocrReplaceMode")?.checked;
  let learned=0,applied=0,referenceOnly=0;
  for(const m of assigned){
    if(applyScannedStock(m.matched,m.qty,replace))applied++;else referenceOnly++;
    if(m.manualCorrection && (m.descriptorVariants?.[0]||m.descriptor)){
      const before=adaptiveSampleCount();
      rememberAdaptiveIcon(m.matched,m.descriptorVariants?.[0]||m.descriptor);
      if(adaptiveSampleCount()>before)learned++;
      m.manualCorrection=false;
    }
  }
  if(applied){saveState();renderAll()}
  status.className=applied?"ocr-status ok":"ocr-status warn";
  status.textContent=`Applied ${applied} stock item(s)${referenceOnly?` · ${referenceOnly} recognized library-only item(s)`:""}${learned?` · learned ${learned} corrected icon sample(s)`:""}.`;
}
function updateSelectedImagePreview(file){
  const preview=document.querySelector("#ocrPreview");
  if(preview&&file){
    preview.hidden=false;
    try{preview.src=URL.createObjectURL(file)}catch{}
  }
}
function stopScreenCapture(){
  if(currentScreenStream){
    currentScreenStream.getTracks().forEach(track=>track.stop());
    currentScreenStream=null;
  }
  const video=document.querySelector("#screenVideo");
  if(video)video.srcObject=null;
}
function resetCropEditor(){
  setCropAdjustVisible(false);
  cropSelection=null;
  cropDragging=false;
  cropDragStart=null;
  const editor=document.querySelector("#cropEditor");
  const canvas=document.querySelector("#screenCropCanvas");
  const video=document.querySelector("#screenVideo");
  if(editor)editor.hidden=true;
  if(video)video.hidden=false;
  if(canvas){
    const ctx=canvas.getContext("2d");
    ctx.clearRect(0,0,canvas.width,canvas.height);
  }
  const useBtn=document.querySelector("#useCropBtn");
  if(useBtn)useBtn.disabled=true;
}
async function openScreenCapture(){
  const status=document.querySelector("#ocrStatus");
  const box=document.querySelector("#screenCaptureBox");
  const video=document.querySelector("#screenVideo");
  const freezeBtn=document.querySelector("#freezeScreenBtn");
  const retakeBtn=document.querySelector("#retakeScreenBtn");
  const info=document.querySelector("#screenCaptureInfo");

  if(!navigator.mediaDevices||!navigator.mediaDevices.getDisplayMedia){
    if(status){
      status.className="ocr-status warn";
      status.textContent="Screen Capture API is unavailable here. Open the app on localhost / https, or use Select image.";
    }
    return;
  }

  try{
    stopScreenCapture();
    resetCropEditor();
  setCropAdjustVisible(false);
    if(status){
      status.className="ocr-status";
      status.textContent="Choose the BDO window or monitor in the browser share picker...";
    }

    const stream=await navigator.mediaDevices.getDisplayMedia({video:true,audio:false});
    currentScreenStream=stream;
    const track=stream.getVideoTracks()[0];
    track.addEventListener("ended",()=>{
      if(currentScreenStream===stream){
        currentScreenStream=null;
        if(freezeBtn)freezeBtn.disabled=true;
        if(status){status.className="ocr-status";status.textContent="Screen sharing stopped."}
      }
    });

    if(video){
      video.srcObject=stream;
      video.hidden=false;
      await new Promise((resolve,reject)=>{
        if(video.readyState>=1&&video.videoWidth>0)return resolve();
        const timer=setTimeout(()=>reject(new Error("Timed out waiting for screen frames")),8000);
        video.onloadedmetadata=()=>{clearTimeout(timer);resolve()};
      });
      await video.play();
    }

    if(box)box.hidden=false;
    if(freezeBtn)freezeBtn.disabled=false;
    if(retakeBtn)retakeBtn.disabled=false;
    const settings=track.getSettings?track.getSettings():{};
    if(info)info.textContent=`Captured source ${settings.width||video?.videoWidth||"?"}×${settings.height||video?.videoHeight||"?"} · auto-freezing...`;
    if(status){
      status.className="ocr-status ok";
      status.textContent="Screen selected. Freezing a frame automatically...";
    }
    await new Promise(resolve=>setTimeout(resolve,260));
    if(currentScreenStream===stream) freezeScreenFrame();
  }catch(err){
    console.error(err);
    stopScreenCapture();
    if(status){
      status.className="ocr-status warn";
      status.textContent=`Screen capture could not start: ${err.message}. Try opening the app through localhost.`;
    }
  }
}
function drawCropEditor(){
  const original=document.querySelector("#screenOriginalCanvas");
  const canvas=document.querySelector("#screenCropCanvas");
  if(!original||!canvas||!original.width||!original.height)return;

  const ctx=canvas.getContext("2d");
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(original,0,0,original.width,original.height,0,0,canvas.width,canvas.height);

  if(cropSelection&&cropSelection.w>2&&cropSelection.h>2){
    const s=cropSelection;
    ctx.save();
    ctx.fillStyle="rgba(0,0,0,.58)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    const sx=s.x*(original.width/canvas.width);
    const sy=s.y*(original.height/canvas.height);
    const sw=s.w*(original.width/canvas.width);
    const sh=s.h*(original.height/canvas.height);
    ctx.drawImage(original,sx,sy,sw,sh,s.x,s.y,s.w,s.h);

    ctx.strokeStyle="#f0c96a";
    ctx.lineWidth=2;
    ctx.setLineDash([8,5]);
    ctx.strokeRect(s.x+.5,s.y+.5,s.w-1,s.h-1);
    ctx.setLineDash([]);

    // Live grid overlay: selection must align to the actual item slots.
    const cols=Math.max(1,n(document.querySelector("#iconGridCols")?.value)||9);
    const rows=Math.max(1,n(document.querySelector("#iconGridRows")?.value)||10);
    ctx.save();
    ctx.strokeStyle="rgba(240,201,106,.68)";
    ctx.lineWidth=1;
    for(let c=1;c<cols;c++){
      const gx=s.x+s.w*c/cols;
      ctx.beginPath();ctx.moveTo(gx,s.y);ctx.lineTo(gx,s.y+s.h);ctx.stroke();
    }
    for(let r=1;r<rows;r++){
      const gy=s.y+s.h*r/rows;
      ctx.beginPath();ctx.moveTo(s.x,gy);ctx.lineTo(s.x+s.w,gy);ctx.stroke();
    }
    ctx.restore();

    const label=`${cols}×${rows} · ${Math.round(sw)} × ${Math.round(sh)}`;
    ctx.font="12px Segoe UI, Arial";
    const tw=ctx.measureText(label).width;
    ctx.fillStyle="rgba(7,13,17,.88)";
    ctx.fillRect(s.x,s.y-23,tw+14,21);
    ctx.fillStyle="#f0c96a";
    ctx.fillText(label,s.x+7,s.y-8);
    ctx.restore();
  }
}
function canvasPointFromEvent(event,canvas){
  const rect=canvas.getBoundingClientRect();
  const clientX=event.clientX??event.touches?.[0]?.clientX??0;
  const clientY=event.clientY??event.touches?.[0]?.clientY??0;
  return {
    x:Math.max(0,Math.min(canvas.width,(clientX-rect.left)*(canvas.width/rect.width))),
    y:Math.max(0,Math.min(canvas.height,(clientY-rect.top)*(canvas.height/rect.height)))
  };
}
function setupCropCanvasEvents(){
  const canvas=document.querySelector("#screenCropCanvas");
  if(!canvas||canvas.dataset.cropBound)return;
  canvas.dataset.cropBound="1";

  canvas.addEventListener("pointerdown",event=>{
    event.preventDefault();
    canvas.setPointerCapture?.(event.pointerId);
    cropDragging=true;
    cropDragStart=canvasPointFromEvent(event,canvas);
    cropSelection={x:cropDragStart.x,y:cropDragStart.y,w:0,h:0};
    drawCropEditor();
  });
  canvas.addEventListener("pointermove",event=>{
    if(!cropDragging||!cropDragStart)return;
    const p=canvasPointFromEvent(event,canvas);
    cropSelection={
      x:Math.min(cropDragStart.x,p.x),
      y:Math.min(cropDragStart.y,p.y),
      w:Math.abs(p.x-cropDragStart.x),
      h:Math.abs(p.y-cropDragStart.y)
    };
    drawCropEditor();
  });
  const finish=event=>{
    if(!cropDragging)return;
    cropDragging=false;
    if(cropSelection&&(cropSelection.w<5||cropSelection.h<5))cropSelection=null;
    drawCropEditor();
    const useBtn=document.querySelector("#useCropBtn");
    if(useBtn)useBtn.disabled=!cropSelection;
  };
  canvas.addEventListener("pointerup",finish);
  canvas.addEventListener("pointercancel",finish);
}
function setCropAdjustVisible(show){
  const panel=document.querySelector("#cropAdjustPanel");
  if(panel)panel.hidden=!show;
}
function cropAdjustStep(){
  return Math.max(1,Math.min(40,Math.round(n(document.querySelector("#cropAdjustStep")?.value)||4)));
}
function clampCropSelection(sel){
  const canvas=document.querySelector("#screenCropCanvas");
  if(!sel||!canvas)return sel;
  const minSize=12;
  let x=Math.max(0,Math.min(canvas.width-minSize,sel.x));
  let y=Math.max(0,Math.min(canvas.height-minSize,sel.y));
  let w=Math.max(minSize,Math.min(canvas.width-x,sel.w));
  let h=Math.max(minSize,Math.min(canvas.height-y,sel.h));
  if(x+w>canvas.width) x=Math.max(0,canvas.width-w);
  if(y+h>canvas.height) y=Math.max(0,canvas.height-h);
  return {x,y,w,h};
}
async function refreshCropLockPreview(){
  if(cropSelection&&gridCropLocked){
    await useSelectedScreenArea(true);
  }
}
async function adjustCropSelection(mode){
  if(!cropSelection){
    const status=document.querySelector("#ocrStatus");
    if(status){status.className="ocr-status warn";status.textContent="Capture or freeze a frame, then drag a crop around the Storage grid first."}
    return;
  }
  const step=cropAdjustStep();
  let s={...cropSelection};
  switch(mode){
    case "left": s.x-=step; break;
    case "right": s.x+=step; break;
    case "up": s.y-=step; break;
    case "down": s.y+=step; break;
    case "wider": s.x-=step; s.w+=step*2; break;
    case "narrower": s.x+=step; s.w-=step*2; break;
    case "taller": s.y-=step; s.h+=step*2; break;
    case "shorter": s.y+=step; s.h-=step*2; break;
    case "inset": s.x+=step; s.y+=step; s.w-=step*2; s.h-=step*2; break;
    case "outset": s.x-=step; s.y-=step; s.w+=step*2; s.h+=step*2; break;
  }
  cropSelection=clampCropSelection(s);
  drawCropEditor();
  const useBtn=document.querySelector("#useCropBtn");
  if(useBtn)useBtn.disabled=!cropSelection;
  await refreshCropLockPreview();
}

function buildIntegralSum(arr,width,height){
  const integral=new Float32Array((width+1)*(height+1));
  for(let y=1;y<=height;y++){
    let row=0;
    for(let x=1;x<=width;x++){
      row+=arr[(y-1)*width+(x-1)];
      integral[y*(width+1)+x]=integral[(y-1)*(width+1)+x]+row;
    }
  }
  return integral;
}
function rectIntegral(integral,width,x,y,w,h){
  const stride=width+1;
  const x2=x+w,y2=y+h;
  return integral[y2*stride+x2]-integral[y*stride+x2]-integral[y2*stride+x]+integral[y*stride+x];
}

function smoothProfile(profile,radius=2){
  const out=new Float32Array(profile.length);
  for(let i=0;i<profile.length;i++){
    let sum=0,count=0;
    for(let d=-radius;d<=radius;d++){
      const j=i+d;
      if(j>=0&&j<profile.length){sum+=profile[j];count++}
    }
    out[i]=sum/Math.max(1,count);
  }
  return out;
}
function robustProfileNormalize(profile){
  const sorted=Array.from(profile).sort((a,b)=>a-b);
  const p50=sorted[Math.floor(sorted.length*.50)]||0;
  const p90=sorted[Math.floor(sorted.length*.90)]||p50+1;
  const span=Math.max(1,p90-p50);
  return Float32Array.from(profile,v=>Math.max(0,Math.min(3,(v-p50)/span)));
}
function buildGridEdgeProfiles(canvas){
  const maxW=760;
  const scale=Math.min(1,maxW/canvas.width);
  const w=Math.max(80,Math.round(canvas.width*scale));
  const h=Math.max(80,Math.round(canvas.height*scale));
  const temp=document.createElement('canvas');
  temp.width=w;temp.height=h;
  const ctx=temp.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(canvas,0,0,w,h);
  const d=ctx.getImageData(0,0,w,h).data;
  const lum=new Float32Array(w*h);
  const sat=new Float32Array(w*h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const k=(y*w+x)*4,r=d[k],g=d[k+1],b=d[k+2];
    lum[y*w+x]=.299*r+.587*g+.114*b;
    sat[y*w+x]=Math.max(r,g,b)-Math.min(r,g,b);
  }
  const vertical=new Float32Array(w);
  const horizontal=new Float32Array(h);
  for(let y=1;y<h-1;y++){
    for(let x=1;x<w-1;x++){
      const idx=y*w+x;
      const gx=Math.abs(lum[idx+1]-lum[idx-1]);
      const gy=Math.abs(lum[idx+w]-lum[idx-w]);
      // UI slot borders + icon edges. Saturated icons help locate the grid region,
      // while periodic line fitting later separates cell boundaries from icon detail.
      vertical[x]+=gx + sat[idx]*.035;
      horizontal[y]+=gy + sat[idx]*.035;
    }
  }
  for(let x=0;x<w;x++)vertical[x]/=Math.max(1,h-2);
  for(let y=0;y<h;y++)horizontal[y]/=Math.max(1,w-2);
  return {
    w,h,scale,
    vertical:robustProfileNormalize(smoothProfile(vertical,1)),
    horizontal:robustProfileNormalize(smoothProfile(horizontal,1))
  };
}
function localPeak(profile,pos,radius=2){
  const center=Math.round(pos);
  let best=0;
  for(let d=-radius;d<=radius;d++){
    const i=center+d;
    if(i>=0&&i<profile.length)best=Math.max(best,profile[i]);
  }
  return best;
}
function fitPeriodicGridAxis(profile,count,minCoverage=.72,maxCoverage=.995){
  const length=profile.length;
  const expected=length/count;
  let best=null;
  const minStep=Math.max(5,expected*minCoverage);
  const maxStep=Math.max(minStep+1,expected*1.08);
  for(let step=minStep;step<=maxStep;step+=.5){
    const span=step*count;
    if(span>length*maxCoverage||span<length*.55)continue;
    const maxStart=Math.max(0,length-span);
    const startStride=maxStart>100?2:1;
    for(let start=0;start<=maxStart;start+=startStride){
      let boundary=0,mid=0;
      for(let k=0;k<=count;k++)boundary+=localPeak(profile,start+k*step,2);
      for(let k=0;k<count;k++)mid+=localPeak(profile,start+(k+.5)*step,1);
      boundary/=(count+1);mid/=count;
      const coverage=span/length;
      // Prefer repeated boundaries, broad grid coverage, and avoid simply locking
      // onto icon centers which also contain many edges.
      const score=boundary-mid*.12+coverage*.18;
      if(!best||score>best.score)best={start,step,span,score,boundary,mid,coverage};
    }
  }
  if(!best)return null;
  // Confidence is relative periodic boundary prominence, not an absolute CV score.
  const prominence=Math.max(0,best.boundary-best.mid*.35);
  const confidence=Math.max(0,Math.min(1,(prominence-.18)/1.25));
  return {...best,confidence};
}


function sequenceBoundaryScore(profile,start,step,count){
  if(start<0||start+step*count>profile.length-1)return -Infinity;
  let boundary=0,weight=0,mid=0;
  for(let k=0;k<=count;k++){
    const w=(k===0||k===count)?.72:1;
    boundary+=localPeak(profile,start+k*step,2)*w;
    weight+=w;
  }
  for(let k=0;k<count;k++)mid+=localPeak(profile,start+(k+.5)*step,1);
  boundary/=Math.max(1,weight);
  mid/=Math.max(1,count);
  const left=start,right=(profile.length-1)-(start+step*count);
  const imbalance=Math.abs(left-right)/Math.max(1,profile.length);
  return boundary-mid*.14-imbalance*.035;
}
function chooseGridPhase(profile,fit,count){
  if(!fit)return fit;
  let best={...fit,phaseShift:0,phaseScore:sequenceBoundaryScore(profile,fit.start,fit.step,count)};
  for(let shift=-2;shift<=2;shift++){
    if(!shift)continue;
    const start=fit.start+shift*fit.step;
    const score=sequenceBoundaryScore(profile,start,fit.step,count);
    if(score>best.phaseScore+.018){
      best={...fit,start,span:fit.step*count,phaseShift:shift,phaseScore:score};
    }
  }
  return best;
}
function robustMedian(values){
  const a=values.filter(Number.isFinite).sort((x,y)=>x-y);
  if(!a.length)return 0;
  const m=Math.floor(a.length/2);
  return a.length%2?a[m]:(a[m-1]+a[m])*.5;
}
function anchorOuterAxisLines(profile,refined,fit,count){
  if(!refined||!fit)return refined;
  const src=refined.lines;
  const interior=[];
  for(let k=1;k<count;k++)interior.push({k,pos:src[k]});
  if(interior.length<2)return refined;

  const gaps=[];
  for(let k=2;k<count;k++)gaps.push(src[k]-src[k-1]);
  let pitch=robustMedian(gaps)||fit.step;
  pitch=Math.max(fit.step*.84,Math.min(fit.step*1.16,pitch));

  const intercepts=interior.map(v=>v.pos-v.k*pitch);
  let start=robustMedian(intercepts);
  if(!Number.isFinite(start))start=fit.start;

  // Interior borders are our stable anchors. Refine them only gently.
  const lines=[];
  const strengths=[];
  for(let k=0;k<=count;k++){
    const predicted=start+k*pitch;
    const radius=Math.max(2,Math.round(pitch*((k===0||k===count)?.32:.13)));
    const lo=Math.max(0,Math.floor(predicted-radius));
    const hi=Math.min(profile.length-1,Math.ceil(predicted+radius));
    let bestPos=predicted,bestScore=-Infinity,bestStrength=0;
    for(let i=lo;i<=hi;i++){
      const strength=localPeak(profile,i,1);
      const distance=Math.abs(i-predicted)/Math.max(1,radius);
      const distancePenalty=(k===0||k===count)?.24:.42;
      const score=strength-distance*distancePenalty;
      if(score>bestScore){bestScore=score;bestPos=i;bestStrength=strength}
    }
    // Outer borders can be faint. Don't chase an icon edge if the evidence is weak.
    if((k===0||k===count)&&bestStrength<.18)bestPos=predicted;
    lines.push(bestPos);
    strengths.push(bestStrength);
  }

  // Guard pitch consistency while preserving the anchored outer borders.
  const minGap=pitch*.82,maxGap=pitch*1.18;
  for(let k=1;k<=count;k++){
    const gap=lines[k]-lines[k-1];
    if(gap<minGap)lines[k]=lines[k-1]+minGap;
    else if(gap>maxGap)lines[k]=lines[k-1]+maxGap;
  }

  const finalGaps=[];
  for(let k=0;k<count;k++)finalGaps.push(lines[k+1]-lines[k]);
  const mean=finalGaps.reduce((a,b)=>a+b,0)/Math.max(1,finalGaps.length);
  const variance=finalGaps.reduce((a,b)=>a+(b-mean)*(b-mean),0)/Math.max(1,finalGaps.length);
  const cv=Math.sqrt(variance)/Math.max(1,mean);
  const edgeStrength=((strengths[0]||0)+(strengths[count]||0))*.5;
  const confidence=Math.max(0,Math.min(1,refined.confidence*.78+Math.min(1,edgeStrength/1.05)*.14+Math.max(0,1-cv*14)*.08));
  return {...refined,lines,strengths,gaps:finalGaps,meanGap:mean,cv,confidence,anchored:true,pitch,start};
}
function refinePeriodicAxisLines(profile,fit,count){
  if(!fit)return null;
  const step=fit.step;
  const radius=Math.max(2,Math.round(step*.19));
  const observed=[];
  const strengths=[];

  for(let k=0;k<=count;k++){
    const expected=fit.start+k*step;
    const lo=Math.max(0,Math.floor(expected-radius));
    const hi=Math.min(profile.length-1,Math.ceil(expected+radius));
    let bestPos=expected,bestScore=-Infinity,bestStrength=0;
    for(let i=lo;i<=hi;i++){
      const strength=localPeak(profile,i,1);
      const distance=Math.abs(i-expected)/Math.max(1,radius);
      // Stay near the periodic solution unless a clearly stronger slot border exists.
      const score=strength-distance*.34;
      if(score>bestScore){bestScore=score;bestPos=i;bestStrength=strength}
    }
    observed.push(bestPos);
    strengths.push(bestStrength);
  }

  // Convert to deviations from the regular solution, then gently smooth them.
  // This lets us correct a 1–3px local drift without snapping onto icon edges.
  let dev=observed.map((p,k)=>p-(fit.start+k*step));
  for(let pass=0;pass<2;pass++){
    const next=dev.slice();
    for(let k=1;k<count;k++){
      const neighbor=(dev[k-1]+dev[k+1])*.5;
      next[k]=dev[k]*.64+neighbor*.36;
    }
    dev=next;
  }

  let lines=dev.map((d,k)=>fit.start+k*step+d*.78);
  const minGap=step*.76,maxGap=step*1.24;
  // Monotonic / pitch guard.
  for(let k=1;k<lines.length;k++){
    const gap=lines[k]-lines[k-1];
    if(gap<minGap)lines[k]=lines[k-1]+minGap;
    else if(gap>maxGap)lines[k]=lines[k-1]+maxGap;
  }

  // Remove a residual global slope from deviations: the periodic fit already models pitch.
  // We want fine boundary correction, not another scale drift.
  const first=lines[0]-(fit.start);
  const last=lines[count]-(fit.start+count*step);
  for(let k=0;k<=count;k++){
    const trend=first+(last-first)*(k/count);
    lines[k]-=trend*.42;
  }

  const gaps=[];
  for(let k=0;k<count;k++)gaps.push(lines[k+1]-lines[k]);
  const meanGap=gaps.reduce((s,x)=>s+x,0)/Math.max(1,gaps.length);
  const variance=gaps.reduce((s,x)=>s+(x-meanGap)*(x-meanGap),0)/Math.max(1,gaps.length);
  const cv=Math.sqrt(variance)/Math.max(1,meanGap);
  const avgStrength=strengths.reduce((s,x)=>s+x,0)/Math.max(1,strengths.length);
  const confidence=Math.max(0,Math.min(1,fit.confidence*.62 + Math.min(1,avgStrength/1.15)*.30 + Math.max(0,1-cv*12)*.08));
  return {lines,strengths,gaps,meanGap,cv,confidence};
}
function fineSnapGridGeometry(canvas,cols,rows){
  const p=buildGridEdgeProfiles(canvas);
  const rawFx=fitPeriodicGridAxis(p.vertical,cols,.66,.995);
  const rawFy=fitPeriodicGridAxis(p.horizontal,rows,.66,.995);
  if(!rawFx||!rawFy)return null;

  // Border-anchor pass: test adjacent periodic phases before refinement. This lets
  // the detector recover when the first/last Storage row or column has a weaker border.
  const fx=chooseGridPhase(p.vertical,rawFx,cols);
  const fy=chooseGridPhase(p.horizontal,rawFy,rows);
  const rx0=refinePeriodicAxisLines(p.vertical,fx,cols);
  const ry0=refinePeriodicAxisLines(p.horizontal,fy,rows);
  if(!rx0||!ry0)return null;
  const rx=anchorOuterAxisLines(p.vertical,rx0,fx,cols);
  const ry=anchorOuterAxisLines(p.horizontal,ry0,fy,rows);

  const inv=1/p.scale;
  const xLines=rx.lines.map(x=>Math.max(0,Math.min(canvas.width,x*inv)));
  const yLines=ry.lines.map(y=>Math.max(0,Math.min(canvas.height,y*inv)));
  const x0=xLines[0],x1=xLines[xLines.length-1];
  const y0=yLines[0],y1=yLines[yLines.length-1];
  const cellAspect=((x1-x0)/cols)/Math.max(1,(y1-y0)/rows);
  const aspectPenalty=Math.min(1,Math.abs(Math.log(Math.max(.01,cellAspect)))*.75);
  const phasePenalty=(Math.abs(fx.phaseShift||0)+Math.abs(fy.phaseShift||0))*.025;
  const confidence=Math.max(0,Math.min(1,Math.sqrt(rx.confidence*ry.confidence)*(1-aspectPenalty*.20)-phasePenalty));
  return {xLines,yLines,confidence,xFit:fx,yFit:fy,xRefine:rx,yRefine:ry,borderAnchored:true};
}
function median(values){
  const a=[...values].sort((x,y)=>x-y);
  if(!a.length)return 1;
  const m=Math.floor(a.length/2);
  return a.length%2?a[m]:(a[m-1]+a[m])/2;
}
function rectifyGridCanvas(canvas,geometry,cols,rows){
  const x=geometry.xLines,y=geometry.yLines;
  const widths=[],heights=[];
  for(let c=0;c<cols;c++)widths.push(x[c+1]-x[c]);
  for(let r=0;r<rows;r++)heights.push(y[r+1]-y[r]);
  const cellW=Math.max(20,Math.round(median(widths)));
  const cellH=Math.max(20,Math.round(median(heights)));
  const out=document.createElement('canvas');
  out.width=cellW*cols;out.height=cellH*rows;
  const ctx=out.getContext('2d');
  ctx.imageSmoothingEnabled=true;
  ctx.imageSmoothingQuality='high';

  for(let r=0;r<rows;r++){
    for(let c=0;c<cols;c++){
      // Tiny half-pixel overlap prevents dark seams after resampling but does not
      // import neighboring icon content.
      const sx=Math.max(0,x[c]-.35),sy=Math.max(0,y[r]-.35);
      const sw=Math.min(canvas.width-sx,(x[c+1]-x[c])+.70);
      const sh=Math.min(canvas.height-sy,(y[r+1]-y[r])+.70);
      ctx.drawImage(canvas,sx,sy,sw,sh,c*cellW,r*cellH,cellW,cellH);
    }
  }
  return {canvas:out,cellW,cellH,widths,heights};
}
async function canvasToGridFile(canvas,prefix='storage-finesnap'){
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png',.99));
  if(!blob)throw new Error('Could not create fine-snapped grid.');
  return new File([blob],`${prefix}-${Date.now()}.png`,{type:'image/png'});
}

function snapGridBoundsFromCanvas(canvas,cols,rows){
  const p=buildGridEdgeProfiles(canvas);
  const fx=fitPeriodicGridAxis(p.vertical,cols,.70,.995);
  const fy=fitPeriodicGridAxis(p.horizontal,rows,.70,.995);
  if(!fx||!fy)return null;
  const inv=1/p.scale;
  let x=fx.start*inv,y=fy.start*inv,w=fx.span*inv,h=fy.span*inv;
  // Tiny outward pad preserves border pixels without dragging in UI chrome.
  const px=Math.min(w/cols*.045,2.2*inv);
  const py=Math.min(h/rows*.045,2.2*inv);
  x=Math.max(0,x-px);y=Math.max(0,y-py);
  w=Math.min(canvas.width-x,w+px*2);h=Math.min(canvas.height-y,h+py*2);
  const aspect=(w/cols)/(h/rows);
  const aspectPenalty=Math.min(1,Math.abs(Math.log(Math.max(.01,aspect)))*.85);
  const confidence=Math.max(0,Math.min(1,Math.sqrt(fx.confidence*fy.confidence)*(1-aspectPenalty*.28)));
  return {x,y,w,h,confidence,xFit:fx,yFit:fy};
}
async function cropCanvasToFile(canvas,bounds,prefix='storage-grid'){
  const x=Math.max(0,Math.round(bounds.x)),y=Math.max(0,Math.round(bounds.y));
  const w=Math.max(1,Math.min(canvas.width-x,Math.round(bounds.w)));
  const h=Math.max(1,Math.min(canvas.height-y,Math.round(bounds.h)));
  const out=document.createElement('canvas');out.width=w;out.height=h;
  out.getContext('2d').drawImage(canvas,x,y,w,h,0,0,w,h);
  const blob=await new Promise(resolve=>out.toBlob(resolve,'image/png',.98));
  if(!blob)throw new Error('Could not create snapped grid crop.');
  return new File([blob],`${prefix}-${Date.now()}.png`,{type:'image/png'});
}
// Robust grid detector: BDO slots are separated by dark gaps. Project brightness onto
// each axis, then find the uniform line set (period + phase) whose boundaries fall in the
// darkest gaps. This is far more reliable than edge-fitting, which drifted ~10px high and
// pulled the previous row's quantity number into every cell.
function gridBrightnessProfiles(canvas){
  const w=canvas.width,h=canvas.height;
  const ctx=canvas.getContext("2d",{willReadFrequently:true});
  const d=ctx.getImageData(0,0,w,h).data;
  const col=new Float64Array(w),rowp=new Float64Array(h);
  for(let y=0;y<h;y++){
    let rs=0;const base=y*w*4;
    for(let x=0;x<w;x++){
      const i=base+x*4;
      const g=0.299*d[i]+0.587*d[i+1]+0.114*d[i+2];
      col[x]+=g;rs+=g;
    }
    rowp[y]=rs/w;
  }
  for(let x=0;x<w;x++)col[x]/=h;
  return {col,rowp};
}
function bestUniformGridLines(profile,ncells){
  const len=profile.length,period=len/ncells,minDist=period*0.6;
  // Light smoothing to suppress single-pixel noise.
  const sm=new Float64Array(len);
  for(let i=0;i<len;i++){let s=0,n2=0;for(let d=-1;d<=1;d++){const q=i+d;if(q>=0&&q<len){s+=profile[q];n2++;}}sm[i]=s/n2;}
  // Find local-minima valleys (dark gaps).
  const cand=[];
  for(let i=1;i<len-1;i++){if(sm[i]<=sm[i-1]&&sm[i]<=sm[i+1])cand.push(i);}
  // Greedily keep the darkest valleys respecting a minimum spacing.
  cand.sort((a,b)=>sm[a]-sm[b]);
  const acc=[];
  for(const c of cand){if(acc.every(a=>Math.abs(a-c)>=minDist))acc.push(c);}
  if(acc.length<ncells+1){
    // Not enough valleys detected — fall back to a plain uniform grid across the field.
    const lines=[];for(let k=0;k<=ncells;k++)lines.push(k*period);
    return {lines,score:0};
  }
  // Take the ncells+1 darkest, order by position, and fit a uniform grid between the
  // extreme gaps (robust to a stray dark item pixel inside a cell).
  const chosen=acc.slice(0,ncells+1).sort((a,b)=>a-b);
  const first=chosen[0],last=chosen[chosen.length-1];
  const lines=[];for(let k=0;k<=ncells;k++)lines.push(first+(last-first)*k/ncells);
  return {lines,score:sm[first]};
}
function projectionGridGeometry(canvas,cols,rows){
  try{
    const {col,rowp}=gridBrightnessProfiles(canvas);
    const rx=bestUniformGridLines(col,cols),ry=bestUniformGridLines(rowp,rows);
    if(!rx||!ry)return null;
    const meanC=col.reduce((a,b)=>a+b,0)/col.length;
    const meanR=rowp.reduce((a,b)=>a+b,0)/rowp.length;
    // boundaries clearly darker than the field ⇒ confident grid
    const conf=Math.max(0,Math.min(1,((meanC-rx.score)/Math.max(1,meanC)+(meanR-ry.score)/Math.max(1,meanR))*0.9+0.3));
    return {xLines:rx.lines,yLines:ry.lines,confidence:conf,projection:true};
  }catch(err){console.warn("projection grid failed",err);return null;}
}
async function autoSnapGridFile(file){
  const canvas=await getRawStorageCanvas(file);
  const cols=Math.max(1,n(document.querySelector('#iconGridCols')?.value)||9);
  const rows=Math.max(1,n(document.querySelector('#iconGridRows')?.value)||10);
  // Prefer the robust projection detector; fall back to the old edge-fit snapper.
  const geometry=projectionGridGeometry(canvas,cols,rows)||fineSnapGridGeometry(canvas,cols,rows);
  if(!geometry)return {file,snapped:false,confidence:0};

  // v15.4: NO cell rectification / stretching. Crop the detected outer grid directly
  // from the source and preserve every source pixel inside it.
  const rawOuter={
    x:geometry.xLines[0],
    y:geometry.yLines[0],
    w:geometry.xLines[geometry.xLines.length-1]-geometry.xLines[0],
    h:geometry.yLines[geometry.yLines.length-1]-geometry.yLines[0]
  };
  const cropX=Math.max(0,Math.round(rawOuter.x));
  const cropY=Math.max(0,Math.round(rawOuter.y));
  const cropW=Math.max(1,Math.min(canvas.width-cropX,Math.round(rawOuter.w)));
  const cropH=Math.max(1,Math.min(canvas.height-cropY,Math.round(rawOuter.h)));
  const outer={x:cropX,y:cropY,w:cropW,h:cropH};
  const snappedFile=await cropCanvasToFile(canvas,outer,'storage-nostretch');

  // Store real slot borders as normalized positions inside the untouched crop.
  // OCR/recognition can use these boundaries without forcing equal-sized cells.
  const relativeXLines=geometry.xLines.map(x=>Math.max(0,Math.min(1,(x-cropX)/cropW)));
  const relativeYLines=geometry.yLines.map(y=>Math.max(0,Math.min(1,(y-cropY)/cropH)));
  relativeXLines[0]=0; relativeXLines[relativeXLines.length-1]=1;
  relativeYLines[0]=0; relativeYLines[relativeYLines.length-1]=1;

  return {
    file:snappedFile,
    snapped:true,
    fineSnapped:true,
    noStretch:true,
    confidence:geometry.confidence,
    bounds:outer,
    geometry,
    relativeXLines,
    relativeYLines,
    sourceWidth:canvas.width,
    sourceHeight:canvas.height,
    cropWidth:cropW,
    cropHeight:cropH
  };
}
function gridFitLabel(confidence){
  const pct=Math.round(Math.max(0,Math.min(1,confidence||0))*100);
  return {pct,kind:pct>=70?'good':(pct>=48?'medium':'bad')};
}
function updateGridFitBadge(){
  const badge=document.querySelector('#gridFitBadge');
  if(!badge)return;
  if(!gridSnapMeta){badge.className='grid-fit-badge';badge.textContent='GRID FIT —';return}
  const fit=gridFitLabel(gridSnapMeta.confidence);
  badge.className=`grid-fit-badge ${fit.kind}`;
  badge.textContent=`GRID FIT ${fit.pct}%`;
}

function clampGridScalePct(v){
  return Math.max(94,Math.min(106,Math.round((Number(v)||100)*10)/10));
}
function adjustedGridLines(lines){
  if(!Array.isArray(lines)||lines.length<2)return lines;
  const factor=gridScalePct/100;
  if(Math.abs(factor-1)<0.0001)return [...lines];
  const last=lines.length-1;
  const minGap=0.0025;
  const out=lines.map(v=>0.5+(v-0.5)*factor);
  out[0]=0;out[last]=1;
  let prev=0;
  for(let i=1;i<last;i++){
    const maxAllowed=1-minGap*(last-i);
    out[i]=Math.max(prev+minGap,Math.min(maxAllowed,out[i]));
    prev=out[i];
  }
  out[last]=1;
  return out;
}
function updateGridScaleUi(){
  const slider=document.querySelector('#gridScaleSlider');
  const valueEl=document.querySelector('#gridScaleValue');
  if(slider)slider.value=String(gridScalePct);
  if(valueEl)valueEl.textContent=`${gridScalePct.toFixed(1).replace(/\.0$/,'')}%`;
}
async function rerenderGridAfterScaleChange(){
  updateGridScaleUi();
  if(currentStorageImageFile && gridSnapMeta){
    await renderLockedGridPreview(currentStorageImageFile);
  }
}
async function setGridScalePct(value){
  gridScalePct=clampGridScalePct(value);
  await rerenderGridAfterScaleChange();
}
function resetGridScalePct(){
  gridScalePct=100;
  updateGridScaleUi();
}

function autoDetectStorageGridSelection(){
  const original=document.querySelector("#screenOriginalCanvas");
  const display=document.querySelector("#screenCropCanvas");
  if(!original||!display||!original.width||!original.height) return null;
  const targetW=Math.max(260,Math.min(440,original.width));
  const scale=targetW/original.width;
  const targetH=Math.max(160,Math.round(original.height*scale));
  const temp=document.createElement("canvas");
  temp.width=targetW; temp.height=targetH;
  const tctx=temp.getContext("2d",{willReadFrequently:true});
  tctx.drawImage(original,0,0,targetW,targetH);
  const data=tctx.getImageData(0,0,targetW,targetH).data;
  const signal=new Float32Array(targetW*targetH);
  const lums=new Float32Array(targetW*targetH);
  for(let y=0;y<targetH;y++) for(let x=0;x<targetW;x++){
    const i=(y*targetW+x)*4;
    const r=data[i],g=data[i+1],b=data[i+2];
    const mx=Math.max(r,g,b), mn=Math.min(r,g,b);
    const lum=(r+g+b)/3;
    lums[y*targetW+x]=lum;
    let sat=mx-mn;
    if(lum<16) sat*=0.28;
    if(lum>245) sat*=0.55;
    signal[y*targetW+x]=sat*0.8;
  }
  for(let y=1;y<targetH;y++) for(let x=1;x<targetW;x++){
    const idx=y*targetW+x;
    const lum=lums[idx];
    const grad=Math.abs(lum-lums[idx-1])+Math.abs(lum-lums[idx-targetW]);
    signal[idx]+=grad*1.15;
  }
  const integral=buildIntegralSum(signal,targetW,targetH);
  const aspect=expectedGridAspect();
  let best=null;
  for(let w=Math.round(targetW*0.18); w<=Math.round(targetW*0.38); w+=4){
    const h=Math.round(w/aspect);
    if(h<Math.round(targetH*0.20) || h>Math.round(targetH*0.55)) continue;
    const xMin=Math.max(0,Math.round(targetW*0.30));
    const xMax=Math.max(xMin,targetW-w-2);
    const yMin=Math.max(0,Math.round(targetH*0.24));
    const yMax=Math.max(yMin,targetH-h-2);
    for(let y=yMin;y<=yMax;y+=4){
      for(let x=xMin;x<=xMax;x+=4){
        const avg=rectIntegral(integral,targetW,x,y,w,h)/(w*h);
        const cx=(x+w/2)/targetW, cy=(y+h/2)/targetH;
        const locPenalty=Math.abs(cx-0.66)*34 + Math.abs(cy-0.60)*24;
        const edgePenalty=(x<targetW*0.25||y<targetH*0.18)?8:0;
        const score=avg - locPenalty - edgePenalty + (w/targetW)*8;
        if(!best||score>best.score) best={x,y,w,h,score};
      }
    }
  }
  if(!best) return null;
  // enforce expected aspect and give a tiny outward margin so full slots are kept
  let cx=best.x+best.w/2, cy=best.y+best.h/2;
  let estW=(best.w + best.h*aspect)/2;
  let estH=estW/aspect;
  // v15.3: keep generous context around the coarse guess. Fine-snap will remove it.
  // This prevents a weak outer row/column from being irreversibly cropped before anchoring.
  estW*=1.18; estH*=1.16;
  let x=Math.round(cx-estW/2), y=Math.round(cy-estH/2), w=Math.round(estW), h=Math.round(estH);
  x=Math.max(0,Math.min(targetW-w,x));
  y=Math.max(0,Math.min(targetH-h,y));
  const dx=display.width/targetW, dy=display.height/targetH;
  return clampCropSelection({x:x*dx,y:y*dy,w:w*dx,h:h*dy});
}

async function freezeScreenFrame(){
  const video=document.querySelector("#screenVideo");
  const original=document.querySelector("#screenOriginalCanvas");
  const canvas=document.querySelector("#screenCropCanvas");
  const editor=document.querySelector("#cropEditor");
  const status=document.querySelector("#ocrStatus");
  const info=document.querySelector("#screenCaptureInfo");
  if(!video||!original||!canvas||!video.videoWidth||!video.videoHeight){
    if(status){status.className="ocr-status warn";status.textContent="No live screen frame is available yet."}
    return;
  }

  original.width=video.videoWidth;
  original.height=video.videoHeight;
  original.getContext("2d").drawImage(video,0,0,original.width,original.height);

  const maxW=1360;
  const maxH=820;
  const scale=Math.min(1,maxW/original.width,maxH/original.height);
  canvas.width=Math.max(1,Math.round(original.width*scale));
  canvas.height=Math.max(1,Math.round(original.height*scale));
  cropSelection=null;
  drawCropEditor();
  setupCropCanvasEvents();

  video.hidden=true;
  if(editor)editor.hidden=false;
  stopScreenCapture();
  const freezeBtn=document.querySelector("#freezeScreenBtn");
  const useBtn=document.querySelector("#useCropBtn");
  if(freezeBtn)freezeBtn.disabled=true;
  if(useBtn)useBtn.disabled=true;
  const reselectBtn=document.querySelector("#reselectGridBtn");
  if(reselectBtn)reselectBtn.disabled=false;

  const autoSel=autoDetectStorageGridSelection();
  if(autoSel){
    cropSelection=autoSel;
    drawCropEditor();
    if(useBtn)useBtn.disabled=false;
    if(info)info.textContent="Frame frozen · storage grid detected + snapped. Verify the gold overlay, then click Quick Scan.";
    await useSelectedScreenArea(true);
    if(status){
      status.className="ocr-status ok";
      status.textContent="Storage grid auto-snapped. If Grid Fit is low or the overlay looks wrong, use Re-select Grid once.";
    }
  }else{
    if(info)info.textContent="Frame frozen · drag a rectangle around the Storage grid.";
    if(status){
      status.className="ocr-status ok";
      status.textContent="Auto-crop could not lock confidently. Drag the gold 9×10 box around the Storage item slots, then click Quick Scan.";
    }
  }
}
function exactGridBaseBounds(canvas){
  return {x:0,y:0,w:canvas.width,h:canvas.height};
}
function expectedGridAspect(){
  const cols=Math.max(1,n(document.querySelector("#iconGridCols")?.value)||9);
  const rows=Math.max(1,n(document.querySelector("#iconGridRows")?.value)||10);
  return cols/rows;
}
function gridCropAspectCheck(width,height){
  const ratio=width/Math.max(1,height);
  const expected=expectedGridAspect();
  const relative=ratio/expected;
  return {ratio,expected,good:relative>=.68&&relative<=1.42};
}
async function renderLockedGridPreview(file){
  const box=document.querySelector("#lockedGridBox");
  const canvas=document.querySelector("#lockedGridCanvas");
  const info=document.querySelector("#lockedGridInfo");
  const warn=document.querySelector("#lockedGridWarning");
  if(!file||!canvas)return;
  try{
    const bitmap=await createImageBitmap(file);
    const maxW=720,maxH=620;
    const scale=Math.min(1,maxW/bitmap.width,maxH/bitmap.height);
    canvas.width=Math.max(1,Math.round(bitmap.width*scale));
    canvas.height=Math.max(1,Math.round(bitmap.height*scale));
    const ctx=canvas.getContext("2d");
    ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);

    const cols=Math.max(1,n(document.querySelector("#iconGridCols")?.value)||9);
    const rows=Math.max(1,n(document.querySelector("#iconGridRows")?.value)||10);
    ctx.save();
    // v15.4: draw the DETECTED slot borders over the untouched crop. No equal-grid
    // resampling is used, so icon aspect ratio remains exactly as captured.
    const xs=(gridSnapMeta?.noStretch&&gridSnapMeta.relativeXLines?.length===cols+1)
      ? effectiveGridLines("x",gridSnapMeta.relativeXLines)
      : Array.from({length:cols+1},(_,i)=>i/cols);
    const ys=(gridSnapMeta?.noStretch&&gridSnapMeta.relativeYLines?.length===rows+1)
      ? effectiveGridLines("y",gridSnapMeta.relativeYLines)
      : Array.from({length:rows+1},(_,i)=>i/rows);
    ctx.strokeStyle="rgba(240,201,106,.82)";
    ctx.lineWidth=1;
    for(let c=1;c<cols;c++){
      const x=Math.round(canvas.width*xs[c])+.5;
      ctx.beginPath();ctx.moveTo(x,.5);ctx.lineTo(x,canvas.height-.5);ctx.stroke();
    }
    for(let r=1;r<rows;r++){
      const y=Math.round(canvas.height*ys[r])+.5;
      ctx.beginPath();ctx.moveTo(.5,y);ctx.lineTo(canvas.width-.5,y);ctx.stroke();
    }
    ctx.strokeStyle="rgba(247,214,125,.99)";
    ctx.lineWidth=1.5;
    ctx.strokeRect(.75,.75,Math.max(1,canvas.width-1.5),Math.max(1,canvas.height-1.5));
    ctx.restore();

    const check=gridCropAspectCheck(bitmap.width,bitmap.height);
    if(box)box.hidden=false;
    if(info){
      const fit=gridSnapMeta?gridFitLabel(gridSnapMeta.confidence):null;
      info.textContent=`${cols} × ${rows} no-stretch border grid · true-pixel frame · crop ${bitmap.width}×${bitmap.height}${fit?` · fit ${fit.pct}%`:''} · scale ${gridScalePct.toFixed(1).replace(/\.0$/,'')}%`; 
    }
    updateGridFitBadge();
    if(warn){
      warn.className=`locked-grid-warning ${check.good?"good":"bad"}`;
      const fit=gridSnapMeta?gridFitLabel(gridSnapMeta.confidence):null;
      warn.className=`locked-grid-warning ${fit?.kind==='bad'?'bad':'good'}`;
      warn.textContent=fit?.kind==='bad'
        ? `Fine-snap fit is low (${fit.pct}%). Use More tools → Re-select Grid before scanning.`
        : `No Stretch ${fit?fit.pct+'%':'ready'} · source pixels preserved; gold lines follow detected slot borders.`;
    }
  }catch(err){console.warn("grid preview",err)}
}
async function autoAcceptUploadedGrid(file){
  gridCropLocked=false;
  gridSnapMeta=null;
  resetGridScalePct();
  updateGridLockStateBadge(false);
  if(!file)return;
  const status=document.querySelector('#ocrStatus');
  try{
    resetGridScalePct();
    const result=await autoSnapGridFile(file);
    currentStorageImageFile=result.file;
    gridSnapMeta=result;
    const fit=gridFitLabel(result.confidence);
    gridCropLocked=result.snapped&&fit.pct>=42;
    updateSelectedImagePreview(result.file);
    await renderLockedGridPreview(result.file);
    await precisionDetectCurrentGrid(true);
    const quickBtn=document.querySelector('#useCropBtn');
    if(quickBtn)quickBtn.disabled=!gridCropLocked;
    if(status){
      status.className=gridCropLocked?'ocr-status ok':'ocr-status warn';
      status.textContent=gridCropLocked
        ? `No-stretch grid locked · fit ${fit.pct}%. Click Quick Scan, or Re-select Grid if the detected borders look wrong.`
        : `Fine-snap fit is low (${fit.pct}%). Capture/Re-select the item grid more tightly.`;
    }
  }catch(err){
    console.error(err);
    if(status){status.className='ocr-status warn';status.textContent=`Fine-snap failed: ${err.message}`}
  }
}
function requireLockedGrid(){
  const status=document.querySelector("#ocrStatus");
  if(gridCropLocked){
    const fit=gridSnapMeta?gridFitLabel(gridSnapMeta.confidence):null;
    if(!fit||fit.pct>=42)return true;
  }
  if(status){
    status.className="ocr-status warn";
    status.textContent="Grid is not locked yet. Crop ONLY the item squares and click Quick Scan before Preview / Qty OCR / Recognition.";
  }
  return false;
}

async function useSelectedScreenArea(silent=false){
  const original=document.querySelector('#screenOriginalCanvas');
  const display=document.querySelector('#screenCropCanvas');
  const status=document.querySelector('#ocrStatus');
  if(!original||!display||!original.width||!cropSelection){
    if(status){status.className='ocr-status warn';status.textContent='Drag a crop rectangle first.'}
    return;
  }
  const scaleX=original.width/display.width,scaleY=original.height/display.height;
  const sx=Math.max(0,Math.round(cropSelection.x*scaleX));
  const sy=Math.max(0,Math.round(cropSelection.y*scaleY));
  const sw=Math.min(original.width-sx,Math.max(1,Math.round(cropSelection.w*scaleX)));
  const sh=Math.min(original.height-sy,Math.max(1,Math.round(cropSelection.h*scaleY)));
  const roughCanvas=document.createElement('canvas');roughCanvas.width=sw;roughCanvas.height=sh;
  roughCanvas.getContext('2d').drawImage(original,sx,sy,sw,sh,0,0,sw,sh);
  const roughBlob=await new Promise(resolve=>roughCanvas.toBlob(resolve,'image/png',.98));
  if(!roughBlob){if(status){status.className='ocr-status warn';status.textContent='Could not create cropped image.'}return}
  const roughFile=new File([roughBlob],`storage-snip-${Date.now()}.png`,{type:'image/png'});
  try{
    resetGridScalePct();
    const result=await autoSnapGridFile(roughFile);
    currentStorageImageFile=result.file;
    gridSnapMeta=result;
    const fit=gridFitLabel(result.confidence);
    gridCropLocked=result.snapped&&fit.pct>=42;
    updateSelectedImagePreview(result.file);
    await renderLockedGridPreview(result.file);
    await precisionDetectCurrentGrid(true);
    const reselect=document.querySelector('#reselectGridBtn');
    if(reselect)reselect.disabled=false;
    if(status&&!silent){
      status.className=gridCropLocked?'ocr-status ok':'ocr-status warn';
      status.textContent=gridCropLocked
        ? `No-stretch grid locked · fit ${fit.pct}%. One gold outline should follow one real item slot.`
        : `Grid fit ${fit.pct}% is too low. Use Re-select Grid and drag around the item slots again.`;
    }
  }catch(err){
    console.error(err);
    currentStorageImageFile=roughFile;gridSnapMeta=null;gridCropLocked=false;
    updateSelectedImagePreview(roughFile);
    if(status&&!silent){status.className='ocr-status warn';status.textContent=`Fine-snap failed: ${err.message}`}
  }
}
function reselectGrid(){
  const original=document.querySelector('#screenOriginalCanvas');
  const canvas=document.querySelector('#screenCropCanvas');
  const editor=document.querySelector('#cropEditor');
  const box=document.querySelector('#screenCaptureBox');
  const locked=document.querySelector('#lockedGridBox');
  const status=document.querySelector('#ocrStatus');
  if(!original||!original.width||!canvas){
    if(status){status.className='ocr-status warn';status.textContent='No frozen frame is available. Click Capture first.'}
    return;
  }
  gridCropLocked=false;gridSnapMeta=null;currentStorageImageFile=null;updateGridFitBadge();
  cropSelection=null;
  drawCropEditor();
  setupCropCanvasEvents();
  if(box)box.hidden=false;if(editor)editor.hidden=false;if(locked)locked.hidden=true;
  const use=document.querySelector('#useCropBtn');if(use)use.disabled=true;
  if(status){status.className='ocr-status ok';status.textContent='Re-select Grid: drag once around the 9×10 item slots. Fine Snap will refine each row/column boundary after your drag.'}
} 

function clearOcr(){
  ocrMatches=[];
  iconScanRows=[];
  ocrProcessedBlob=null;
  currentStorageImageFile=null;
  gridCropLocked=false;
  gridSnapMeta=null;
  resetGridScalePct();
  updateGridFitBadge();
  const locked=document.querySelector("#lockedGridBox");
  if(locked)locked.hidden=true;
  const text=document.querySelector("#ocrText");
  const preview=document.querySelector("#ocrPreview");
  const file=document.querySelector("#ocrImageInput");
  const status=document.querySelector("#ocrStatus");
  if(text)text.value="";
  if(preview){preview.hidden=true;preview.removeAttribute("src")}
  if(file)file.value="";
  stopScreenCapture();
  resetCropEditor();
  setCropAdjustVisible(false);
  if(status){
    status.className="ocr-status";
    status.textContent="Select an image, or click Capture Screen and choose the BDO window / monitor.";
  }
  renderOcrMatches();
}


function iconStatus(message,kind=""){
  const el=document.querySelector("#iconLibraryStatus");
  if(!el)return;
  el.className=`icon-library-status ${kind}`.trim();
  el.textContent=message;
}

function updateBuiltinLibraryStatus(extra=""){
  const el=document.querySelector("#iconLibraryStatus");
  if(!el)return;
  const count=BUILTIN_ICON_LIBRARY.length;
  const active=scanScopeItems().length;
  el.className=`icon-library-status ${count?"ok":"warn"}`;
  el.textContent=count
    ? `Master Scan Library: ${count} items · active scope ${SCAN_SCOPE_LABELS[scanLibraryScope]} (${active}).${extra?" "+extra:""}`
    : "Scan library failed to load.";
}
function renderScanScopeUi(){
  const stats=document.querySelector("#scanLibraryStats");
  if(stats){
    const defs=[["materials","Materials"],["elixir","Elixirs"],["draught","Draughts"],["harmony","Harmony"]];
    stats.innerHTML=defs.map(([key,label])=>`<span><b>${label}</b><strong>${scanScopeItems(key).length}</strong></span>`).join("");
  }
  document.querySelectorAll("[data-scan-scope]").forEach(btn=>btn.classList.toggle("active",btn.dataset.scanScope===scanLibraryScope));
  const activeCount=document.querySelector("#activeScanLibraryCount");if(activeCount)activeCount.textContent=scanScopeItems().length;
}
function setScanLibraryScope(scope){
  scanLibraryScope=SCAN_SCOPE_LABELS[scope]?scope:"all";
  renderScanScopeUi();
  renderMaterialLibrary();
  renderOcrMatches();
  updateBuiltinLibraryStatus();
}
function renderMaterialLibrary(){
  const grid=document.querySelector("#materialLibraryGrid");
  const count=document.querySelector("#libraryVisibleCount");
  const badge=document.querySelector("#libraryCountBadge");
  if(!grid)return;

  const q=(document.querySelector("#librarySearch")?.value||"").trim().toLowerCase();
  const rows=BUILTIN_ICON_LIBRARY.filter(x=>!q||x.name.toLowerCase().includes(q));

  grid.innerHTML=rows.map(item=>{
    const similar=item.similarPeers?.length||0;
    const label=item.scanLabel||SCAN_SCOPE_LABELS[item.scanGroup]||"Material";
    return `<article class="material-lib-card ${similar?"similar":""}">
      <img src="${item.icon}" alt="">
      <div>
        <strong>${item.name}</strong>
        <small><span class="scan-category-tag">${label}</span>${similar?` · <span class="library-similar-badge">${similar} similar icon(s)</span>`:""}</small>
      </div>
    </article>`;
  }).join("");

  if(count)count.textContent=`${rows.length} / ${BUILTIN_ICON_LIBRARY.length} items`;
  if(badge)badge.textContent=BUILTIN_ICON_LIBRARY.length;
  renderScanScopeUi();
}

function clampUnit(v){return Math.max(0,Math.min(1,v));}
function collectBorderBackgroundSamples(img,w,h){
  const pts=[];
  const step=Math.max(2,Math.floor(Math.min(w,h)/8));
  for(let x=1;x<w-1;x+=step){pts.push([x,1],[x,h-2]);}
  for(let y=1;y<h-1;y+=step){pts.push([1,y],[w-2,y]);}
  pts.push([1,1],[w-2,1],[1,h-2],[w-2,h-2],[Math.floor(w/2),1],[Math.floor(w/2),h-2]);
  let r=0,g=0,b=0,count=0;
  for(const [x,y] of pts){
    const k=(y*w+x)*4;
    r+=img[k];g+=img[k+1];b+=img[k+2];count++;
  }
  return {r:r/Math.max(1,count),g:g/Math.max(1,count),b:b/Math.max(1,count)};
}
function normalizeForegroundCanvas(inputCanvas, options={}){
  const src=inputCanvas;
  const ctx=src.getContext("2d",{willReadFrequently:true});
  const {width:w,height:h}=src;
  const img=ctx.getImageData(0,0,w,h);
  const d=img.data;
  const bg=collectBorderBackgroundSamples(d,w,h);
  const mask=new Uint8Array(w*h);
  const total=w*h;
  const minBright=options.minBright??26;
  const diffA=options.diffA??22;
  const diffB=options.diffB??34;
  for(let y=0;y<h;y++){
    for(let x=0;x<w;x++){
      const idx=y*w+x,k=idx*4;
      const a=d[k+3]/255;
      if(a<0.03)continue;
      const r=d[k],g=d[k+1],b=d[k+2];
      const maxv=Math.max(r,g,b), minv=Math.min(r,g,b);
      const diff=Math.sqrt((r-bg.r)*(r-bg.r)+(g-bg.g)*(g-bg.g)+(b-bg.b)*(b-bg.b));
      const sat=maxv?((maxv-minv)/maxv):0;
      const bright=maxv;
      const fg=(diff>diffA && bright>minBright) || diff>diffB || (bright>52 && sat>0.14);
      if(fg)mask[idx]=1;
    }
  }
  const visited=new Uint8Array(total);
  let best=null;
  const dirs=[1,-1,w,-w];
  for(let i=0;i<total;i++){
    if(!mask[i]||visited[i])continue;
    const q=[i]; visited[i]=1;
    let area=0,minX=w,minY=h,maxX=0,maxY=0,sumX=0,sumY=0,touch=0;
    while(q.length){
      const cur=q.pop();
      area++;
      const x=cur%w,y=(cur/w)|0;
      if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y;
      sumX+=x;sumY+=y;
      if(x===0||y===0||x===w-1||y===h-1)touch++;
      const left=cur-1,right=cur+1,up=cur-w,down=cur+w;
      if(x>0 && mask[left] && !visited[left]){visited[left]=1;q.push(left)}
      if(x<w-1 && mask[right] && !visited[right]){visited[right]=1;q.push(right)}
      if(y>0 && mask[up] && !visited[up]){visited[up]=1;q.push(up)}
      if(y<h-1 && mask[down] && !visited[down]){visited[down]=1;q.push(down)}
    }
    const bw=maxX-minX+1,bh=maxY-minY+1;
    const cx=sumX/Math.max(1,area),cy=sumY/Math.max(1,area);
    const centerDx=(cx-(w/2))/Math.max(1,w/2),centerDy=(cy-(h*.45))/Math.max(1,h/2);
    const centerBonus=1-Math.min(1,Math.sqrt(centerDx*centerDx+centerDy*centerDy));
    const areaRatio=area/Math.max(1,total);
    const touchPenalty=Math.min(.35,touch/Math.max(1,area)*5);
    const bottomPenalty=cy>h*.78?0.25:0;
    const score=area*(0.86+centerBonus*0.42)-touch*3-(bottomPenalty*area);
    if(!best || score>best.score){
      best={score,area,minX,minY,maxX,maxY,cx,cy,bw,bh,areaRatio,touchPenalty};
    }
  }
  let activeMask=mask;
  if(best && best.area>6){
    activeMask=new Uint8Array(total);
    const pad=1;
    for(let y=Math.max(0,best.minY-pad);y<=Math.min(h-1,best.maxY+pad);y++){
      for(let x=Math.max(0,best.minX-pad);x<=Math.min(w-1,best.maxX+pad);x++){
        const idx=y*w+x;
        if(mask[idx])activeMask[idx]=1;
      }
    }
  } else {
    let minX=w,minY=h,maxX=-1,maxY=-1,area=0,sumX=0,sumY=0;
    for(let i=0;i<total;i++)if(mask[i]){const x=i%w,y=(i/w)|0;area++;sumX+=x;sumY+=y;if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y;}
    if(area){best={area,minX,minY,maxX,maxY,cx:sumX/area,cy:sumY/area,bw:maxX-minX+1,bh:maxY-minY+1,areaRatio:area/Math.max(1,total),touchPenalty:0};}
  }
  if(!best || !Number.isFinite(best.minX))best={minX:0,minY:0,maxX:w-1,maxY:h-1,bw:w,bh:h,cx:w/2,cy:h/2,area:0,areaRatio:0,touchPenalty:0};

  const temp=document.createElement("canvas");
  temp.width=w;temp.height=h;
  const tctx=temp.getContext("2d",{willReadFrequently:true});
  const out=tctx.createImageData(w,h);
  for(let i=0;i<total;i++){
    if(!activeMask[i])continue;
    const k=i*4;
    out.data[k]=d[k];out.data[k+1]=d[k+1];out.data[k+2]=d[k+2];out.data[k+3]=255;
  }
  tctx.putImageData(out,0,0);

  const norm=document.createElement("canvas");
  norm.width=30;norm.height=30;
  const nctx=norm.getContext("2d",{willReadFrequently:true});
  nctx.clearRect(0,0,30,30);
  const pad=2;
  const bw=Math.max(1,best.maxX-best.minX+1),bh=Math.max(1,best.maxY-best.minY+1);
  const scale=Math.min((30-pad*2)/bw,(30-pad*2)/bh);
  const dw=Math.max(1,Math.round(bw*scale)),dh=Math.max(1,Math.round(bh*scale));
  const dx=Math.round((30-dw)/2),dy=Math.round((30-dh)/2);
  nctx.imageSmoothingEnabled=true;
  nctx.drawImage(temp,best.minX,best.minY,bw,bh,dx,dy,dw,dh);

  const normData=nctx.getImageData(0,0,30,30);
  const nd=normData.data;
  const nbg=collectBorderBackgroundSamples(nd,30,30);
  let maskCount=0,sumX=0,sumY=0,minNX=30,minNY=30,maxNX=-1,maxNY=-1;
  for(let y=0;y<30;y++){
    for(let x=0;x<30;x++){
      const idx=y*30+x,k=idx*4;
      const a=nd[k+3]/255;
      if(a<0.02){nd[k+3]=0;continue;}
      const r=nd[k],g=nd[k+1],b=nd[k+2],maxv=Math.max(r,g,b),minv=Math.min(r,g,b);
      const diff=Math.sqrt((r-nbg.r)*(r-nbg.r)+(g-nbg.g)*(g-nbg.g)+(b-nbg.b)*(b-nbg.b));
      const sat=maxv?((maxv-minv)/maxv):0;
      const fg=(diff>18 && maxv>16) || diff>28 || (maxv>44 && sat>.12);
      if(!fg){nd[k+3]=0;continue;}
      maskCount++;sumX+=x;sumY+=y;if(x<minNX)minNX=x;if(x>maxNX)maxNX=x;if(y<minNY)minNY=y;if(y>maxNY)maxNY=y;
    }
  }
  nctx.putImageData(normData,0,0);
  const cx=maskCount?sumX/maskCount/29:0.5, cy=maskCount?sumY/maskCount/29:0.5;
  const nbw=maxNX>=minNX?(maxNX-minNX+1):30, nbh=maxNY>=minNY?(maxNY-minNY+1):30;
  return {
    canvas:norm,
    areaRatio:maskCount/900,
    aspect:nbh?nbw/nbh:1,
    centroidX:cx,
    centroidY:cy,
    bboxFill:(nbw*nbh)/(30*30),
    bbox:{minX:minNX,maxX:maxNX,minY:minNY,maxY:maxNY,width:nbw,height:nbh},
    sourceAreaRatio:best.areaRatio||0,
    touchPenalty:best.touchPenalty||0
  };
}
function iconDescriptorFromCanvas(inputCanvas){
  const sprite=normalizeForegroundCanvas(inputCanvas);
  const norm=sprite.canvas;
  const nctx=norm.getContext("2d",{willReadFrequently:true});
  const d=nctx.getImageData(0,0,30,30).data;
  const gray=[], mask=[], hueHist=new Array(18).fill(0), rgbHist=[new Array(12).fill(0),new Array(12).fill(0),new Array(12).fill(0)];
  const colorGrid=[], fineColorMap=[], alphaGrid=[];
  let mean=0,count=0;
  for(let i=0;i<d.length;i+=4){
    const a=d[i+3]/255,r=d[i]/255,g=d[i+1]/255,b=d[i+2]/255;
    const m=a>0.04?1:0;
    mask.push(m);
    const lum=(0.299*r+0.587*g+0.114*b)*(m?a:0);
    gray.push(lum); if(m){mean+=lum;count++;}
    const v=Math.max(r,g,b),mn=Math.min(r,g,b),delta=v-mn;
    let hue=0;
    if(delta>0.018){
      if(v===r)hue=((g-b)/delta)%6; else if(v===g)hue=(b-r)/delta+2; else hue=(r-g)/delta+4;
      hue=(hue*60+360)%360;
    }
    const sat=v?delta/v:0;
    if(m){
      hueHist[Math.min(17,Math.floor(hue/20))]+=Math.max(.04,sat)*Math.sqrt(Math.max(v,.02))*a;
      rgbHist[0][Math.min(11,Math.floor(r*12))]+=a;
      rgbHist[1][Math.min(11,Math.floor(g*12))]+=a;
      rgbHist[2][Math.min(11,Math.floor(b*12))]+=a;
    }
  }
  mean/=Math.max(1,count);
  let normSq=0;
  for(let i=0;i<gray.length;i++){
    gray[i]=(mask[i]?gray[i]-mean:0);
    normSq+=gray[i]*gray[i];
  }
  const normV=Math.sqrt(normSq)||1;
  for(let i=0;i<gray.length;i++)gray[i]/=normV;
  const hs=hueHist.reduce((a,b)=>a+b,0)||1; for(let i=0;i<hueHist.length;i++)hueHist[i]/=hs;
  for(const h of rgbHist){const sum=h.reduce((a,b)=>a+b,0)||1;for(let i=0;i<h.length;i++)h[i]/=sum}

  const cells=5, cellSize=30/cells;
  for(let gy=0;gy<cells;gy++){
    for(let gx=0;gx<cells;gx++){
      let sr=0,sg=0,sb=0,sw=0;
      const x0=Math.floor(gx*cellSize),x1=Math.ceil((gx+1)*cellSize);
      const y0=Math.floor(gy*cellSize),y1=Math.ceil((gy+1)*cellSize);
      for(let y=y0;y<Math.min(30,y1);y++)for(let x=x0;x<Math.min(30,x1);x++){
        const k=(y*30+x)*4,a=d[k+3]/255;
        if(a<0.04)continue;
        const r=d[k]/255,g=d[k+1]/255,b=d[k+2]/255;
        const v=Math.max(r,g,b),mn=Math.min(r,g,b),chroma=v-mn;
        const wt=Math.max(.08,a*(0.8+Math.min(.5,chroma)));
        sr+=r*wt;sg+=g*wt;sb+=b*wt;sw+=wt;
      }
      if(sw>0){sr/=sw;sg/=sw;sb/=sw}
      colorGrid.push(sr,sg,sb,Math.min(1,sw/(cellSize*cellSize)));
    }
  }
  for(let gy=0;gy<15;gy++){
    for(let gx=0;gx<15;gx++){
      let sr=0,sg=0,sb=0,sw=0;
      const x0=gx*2,y0=gy*2;
      for(let yy=y0;yy<Math.min(30,y0+2);yy++)for(let xx=x0;xx<Math.min(30,x0+2);xx++){
        const k=(yy*30+xx)*4,a=d[k+3]/255;
        if(a<0.04)continue;
        const r=d[k]/255,g=d[k+1]/255,b=d[k+2]/255;
        const v=Math.max(r,g,b),mn=Math.min(r,g,b),chroma=v-mn;
        const wt=a*(0.85+Math.min(.5,chroma));
        sr+=r*wt;sg+=g*wt;sb+=b*wt;sw+=wt;
      }
      if(sw>0){sr/=sw;sg/=sw;sb/=sw}
      fineColorMap.push(sr,sg,sb,Math.min(1,sw/4));
    }
  }
  for(let gy=0;gy<6;gy++){
    for(let gx=0;gx<6;gx++){
      let sw=0;
      const x0=Math.floor(gx*5),x1=Math.min(30,Math.ceil((gx+1)*5));
      const y0=Math.floor(gy*5),y1=Math.min(30,Math.ceil((gy+1)*5));
      for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)sw+=mask[y*30+x]||0;
      alphaGrid.push(sw/Math.max(1,(x1-x0)*(y1-y0)));
    }
  }

  const edge=[];
  for(let y=0;y<30;y++)for(let x=0;x<30;x++){
    const idx=y*30+x;
    if(!mask[idx]){edge.push(0);continue;}
    const lum=(.299*d[idx*4]+.587*d[idx*4+1]+.114*d[idx*4+2])/255;
    const xr=Math.min(29,x+1), yd=Math.min(29,y+1);
    const iR=(y*30+xr), iD=(yd*30+x);
    const lumR=mask[iR]?((.299*d[iR*4]+.587*d[iR*4+1]+.114*d[iR*4+2])/255):0;
    const lumD=mask[iD]?((.299*d[iD*4]+.587*d[iD*4+1]+.114*d[iD*4+2])/255):0;
    edge.push(Math.min(1,Math.abs(lum-lumR)+Math.abs(lum-lumD)));
  }
  const eNorm=Math.sqrt(edge.reduce((a,b)=>a+b*b,0))||1; for(let i=0;i<edge.length;i++)edge[i]/=eNorm;
  return {
    canvas:norm, gray, mask, hist:hueHist, rgbHist, colorGrid, fineColorMap, edge, alphaGrid,
    fill:sprite.areaRatio, aspect:sprite.aspect, centroidX:sprite.centroidX, centroidY:sprite.centroidY,
    bboxFill:sprite.bboxFill, sourceArea:sprite.sourceAreaRatio, touchPenalty:sprite.touchPenalty
  };
}
function shiftedVectorSimilarity(a,b,size=30,maxShift=2){
  let best=-1;
  for(let dy=-maxShift;dy<=maxShift;dy++){
    for(let dx=-maxShift;dx<=maxShift;dx++){
      let dot=0,na=0,nb=0,count=0;
      for(let y=0;y<size;y++){
        const by=y-dy;if(by<0||by>=size)continue;
        for(let x=0;x<size;x++){
          const bx=x-dx;if(bx<0||bx>=size)continue;
          const av=a[y*size+x]||0,bv=b[by*size+bx]||0;
          dot+=av*bv;na+=av*av;nb+=bv*bv;count++;
        }
      }
      const cos=(count&&na>0&&nb>0)?dot/Math.sqrt(na*nb):-1;
      if(cos>best)best=cos;
    }
  }
  return Math.max(0,Math.min(1,(best+1)/2));
}
function histSimilarity(a,b){
  if(!a||!b||a.length!==b.length)return 0;
  let l1=0;for(let i=0;i<a.length;i++)l1+=Math.abs((a[i]||0)-(b[i]||0));
  return Math.max(0,1-l1/2);
}
function rgbHistogramSimilarity(a,b){
  if(!a?.rgbHist||!b?.rgbHist)return 0;
  let total=0;
  for(let c=0;c<3;c++)total+=histSimilarity(a.rgbHist[c],b.rgbHist[c]);
  return total/3;
}
function colorGridSimilarity(a,b){
  if(!a?.colorGrid||!b?.colorGrid||a.colorGrid.length!==b.colorGrid.length)return 0;
  let diff=0,weight=0;
  for(let i=0;i<a.colorGrid.length;i+=4){
    const wa=Math.max(.08,a.colorGrid[i+3]||0), wb=Math.max(.08,b.colorGrid[i+3]||0);
    const w=Math.sqrt(wa*wb);
    const dr=(a.colorGrid[i]||0)-(b.colorGrid[i]||0);
    const dg=(a.colorGrid[i+1]||0)-(b.colorGrid[i+1]||0);
    const db=(a.colorGrid[i+2]||0)-(b.colorGrid[i+2]||0);
    diff+=Math.sqrt(dr*dr+dg*dg+db*db)/Math.sqrt(3)*w;weight+=w;
  }
  return Math.max(0,1-diff/Math.max(.001,weight));
}
function fineColorSimilarity(a,b){
  const x=a?.fineColorMap,y=b?.fineColorMap;
  if(!x||!y||x.length!==y.length)return 0;
  let diff=0,weight=0,maskDiff=0;
  for(let i=0;i<x.length;i+=4){
    const ma=x[i+3]||0, mb=y[i+3]||0;
    const w=.12+Math.sqrt(ma*mb);
    const dr=(x[i]||0)-(y[i]||0),dg=(x[i+1]||0)-(y[i+1]||0),db=(x[i+2]||0)-(y[i+2]||0);
    diff+=Math.sqrt(dr*dr+dg*dg+db*db)/Math.sqrt(3)*w;
    maskDiff+=Math.abs(ma-mb)*.22;
    weight+=w;
  }
  return Math.max(0,1-(diff+maskDiff)/Math.max(.001,weight));
}
function learnedDescriptorSimilarity(a,b){
  if(!a||!b)return 0;
  const hue=histSimilarity(a.hist,b.hist);
  const rgb=(a.rgbHist&&b.rgbHist)?rgbHistogramSimilarity(a,b):0;
  const spatial=colorGridSimilarity(a,b);
  const fine=fineColorSimilarity(a,b);
  return hue*.12+rgb*.18+spatial*.25+fine*.45;
}
function bestAdaptiveScore(name,descs){
  const samples=[...(pretrainedIconSamples[name]||[]),...(adaptiveIconSamples[name]||[])];
  if(!samples.length)return 0;
  const variants=Array.isArray(descs)?descs:[descs];
  let best=0;
  for(const d of variants)for(const sample of samples)best=Math.max(best,learnedDescriptorSimilarity(d,sample));
  return best;
}
function familyScoresFromRanked(ranked){
  const map=new Map();
  for(const row of ranked){
    if(!map.has(row.family))map.set(row.family,[]);
    map.get(row.family).push(row.score);
  }
  const out=[];
  for(const [family,scores] of map){
    scores.sort((a,b)=>b-a);
    const first=scores[0]||0,second=scores[1]??first,third=scores[2]??second;
    // Median-ish family score prevents one accidental template hit from choosing a family.
    const score=first*.62+second*.26+third*.12;
    out.push({family,score,first,second});
  }
  return out.sort((a,b)=>b.score-a.score);
}


function alphaGridSimilarity(a,b){
  const x=a?.alphaGrid,y=b?.alphaGrid;
  if(!x||!y||x.length!==y.length)return 0;
  let diff=0;
  for(let i=0;i<x.length;i++)diff+=Math.abs((x[i]||0)-(y[i]||0));
  return Math.max(0,1-diff/Math.max(1,x.length));
}
function metricCloseness(a,b,span){
  if(!Number.isFinite(a)||!Number.isFinite(b))return 0;
  return Math.max(0,1-Math.min(1,Math.abs(a-b)/Math.max(1e-6,span)));
}
function ratioCloseness(a,b){
  if(!Number.isFinite(a)||!Number.isFinite(b)||a<=0||b<=0)return 0;
  return Math.max(0,1-Math.min(1,Math.abs(Math.log(a/b))/1.2));
}
function descriptorSimilarityDetailed(a,b,family="other"){
  if(!a||!b)return {score:0,mask:0,shape:0,hue:0,rgb:0,spatial:0,edge:0,fine:0,alphaGrid:0,area:0,aspect:0,centroid:0,bbox:0};
  const mask=shiftedVectorSimilarity(a.mask||a.gray,b.mask||b.gray,30,2);
  const shape=shiftedVectorSimilarity(a.gray,b.gray,30,2);
  const hue=histSimilarity(a.hist,b.hist);
  const rgb=rgbHistogramSimilarity(a,b);
  const spatial=colorGridSimilarity(a,b);
  const edge=shiftedVectorSimilarity(a.edge,b.edge,30,2);
  const fine=fineColorSimilarity(a,b);
  const alphaGrid=alphaGridSimilarity(a,b);
  const area=metricCloseness(a.fill,b.fill,.30);
  const aspect=ratioCloseness(a.aspect,b.aspect);
  const centroid=1-Math.min(1,Math.hypot((a.centroidX||.5)-(b.centroidX||.5),(a.centroidY||.5)-(b.centroidY||.5))/0.42);
  const bbox=metricCloseness(a.bboxFill,b.bboxFill,.40);
  let score;
  if(["sap","blood","oil","reagent","water","bottle"].includes(family)){
    score=mask*.20+shape*.08+edge*.09+hue*.05+rgb*.10+spatial*.12+fine*.23+alphaGrid*.08+area*.03+aspect*.01+centroid*.01+bbox*.00;
  }else if(family==="mushroom"){
    score=mask*.23+shape*.17+edge*.15+hue*.04+rgb*.07+spatial*.10+fine*.13+alphaGrid*.06+area*.03+aspect*.01+centroid*.01+bbox*.00;
  }else if(family==="powder"){
    score=mask*.22+shape*.14+edge*.14+hue*.04+rgb*.08+spatial*.11+fine*.15+alphaGrid*.07+area*.03+aspect*.01+centroid*.01+bbox*.00;
  }else{
    score=mask*.22+shape*.13+edge*.12+hue*.04+rgb*.08+spatial*.11+fine*.17+alphaGrid*.07+area*.03+aspect*.02+centroid*.01+bbox*.00;
  }
  return {score,mask,shape,hue,rgb,spatial,fine,edge,alphaGrid,area,aspect,centroid,bbox};
}
function descriptorSimilarity(a,b){return descriptorSimilarityDetailed(a,b).score}
function imageFromSource(src){
  return new Promise((resolve,reject)=>{
    const img=new Image();
    const remote=/^https?:/i.test(String(src||""));
    if(remote)img.crossOrigin="anonymous";
    const timer=remote?setTimeout(()=>reject(new Error("Scan-library icon timed out")),6500):null;
    img.onload=()=>{if(timer)clearTimeout(timer);resolve(img)};
    img.onerror=()=>{if(timer)clearTimeout(timer);reject(new Error("Could not decode scan-library icon"))};
    img.src=src;
  });
}
async function ensureRuntimeIconLibrary(){
  if(runtimeIconLibraryReady&&iconRefLibrary.length)return iconRefLibrary;
  if(runtimeIconLibraryPromise)return runtimeIconLibraryPromise;
  runtimeIconLibraryPromise=(async()=>{
    updateBuiltinLibraryStatus("Preparing exact-match references...");
    let skipped=0;
    const refs=await Promise.all(BUILTIN_ICON_LIBRARY.map(async item=>{
      try{
        const img=await imageFromSource(item.icon);
        const c=document.createElement("canvas");
        c.width=img.naturalWidth||img.width;
        c.height=img.naturalHeight||img.height;
        c.getContext("2d").drawImage(img,0,0);
        return {...item,desc:iconDescriptorFromCanvas(c)};
      }catch(err){
        skipped++;
        console.warn("scan library reference unavailable",item.name,err);
        return {...item,desc:null,runtimeError:true};
      }
    }));
    iconRefLibrary=refs;
    await ensurePretrainedTooltipSamples();
    runtimeIconLibraryReady=true;
    updateBuiltinLibraryStatus(skipped?`Runtime ready · ${refs.length-skipped}/${refs.length} icon descriptors available.`:"Runtime references ready.");
    return refs;
  })().catch(err=>{
    runtimeIconLibraryPromise=null;
    runtimeIconLibraryReady=false;
    throw err;
  });
  return runtimeIconLibraryPromise;
}
function estimateImageBackground(imgData,w,h){
  const pts=[
    [2,2],[Math.max(0,w-3),2],[2,Math.max(0,h-3)],[Math.max(0,w-3),Math.max(0,h-3)]
  ];
  let r=0,g=0,b=0;
  for(const [x,y] of pts){
    const k=(y*w+x)*4;r+=imgData[k];g+=imgData[k+1];b+=imgData[k+2];
  }
  return [r/4,g/4,b/4];
}
function detectStorageGridBounds(canvas){
  const ctx=canvas.getContext("2d",{willReadFrequently:true});
  const w=canvas.width,h=canvas.height;
  const d=ctx.getImageData(0,0,w,h).data;
  const [br,bg,bb]=estimateImageBackground(d,w,h);
  let minX=w,minY=h,maxX=-1,maxY=-1;

  for(let y=0;y<h;y++){
    for(let x=0;x<w;x++){
      const k=(y*w+x)*4;
      const dr=d[k]-br,dg=d[k+1]-bg,db=d[k+2]-bb;
      const dist=Math.sqrt(dr*dr+dg*dg+db*db);
      if(dist>34){
        minX=Math.min(minX,x);maxX=Math.max(maxX,x);
        minY=Math.min(minY,y);maxY=Math.max(maxY,y);
      }
    }
  }
  if(maxX<minX||maxY<minY)return {x:0,y:0,w,h};

  // Small padding, but avoid reintroducing giant blank margins.
  const px=Math.round((maxX-minX+1)*0.015);
  const py=Math.round((maxY-minY+1)*0.015);
  minX=Math.max(0,minX-px);minY=Math.max(0,minY-py);
  maxX=Math.min(w-1,maxX+px);maxY=Math.min(h-1,maxY+py);
  return {x:minX,y:minY,w:maxX-minX+1,h:maxY-minY+1};
}
async function getRawStorageCanvas(file){
  const bitmap=await createImageBitmap(file);
  const c=document.createElement("canvas");
  c.width=bitmap.width;c.height=bitmap.height;
  c.getContext("2d").drawImage(bitmap,0,0);
  return c;
}
function readGridCalibration(){
  const val=(id,def)=>Math.max(0,n(document.querySelector(id)?.value??def));
  return {
    left:val("#gridInsetLeft",0)/100,
    right:val("#gridInsetRight",0)/100,
    top:val("#gridInsetTop",0)/100,
    bottom:val("#gridInsetBottom",0)/100,
    iconTop:val("#iconCropTop",4)/100,
    iconBottom:val("#iconCropBottom",40)/100
  };
}
function calibratedGridBounds(canvas){
  // v15: currentStorageImageFile has already been auto-snapped to the slot grid.
  // Keep manual insets only as an advanced override when the user explicitly changes them.
  const base=exactGridBaseBounds(canvas);
  const cal=readGridCalibration();
  const x=base.x+base.w*cal.left,y=base.y+base.h*cal.top;
  const w=base.w*(1-cal.left-cal.right),h=base.h*(1-cal.top-cal.bottom);
  return {x,y,w:Math.max(1,w),h:Math.max(1,h)};
}
function cellGeometry(bounds,col,row,cols,rows){
  const xs=gridSnapMeta?.noStretch?effectiveGridLines("x",gridSnapMeta.relativeXLines):null;
  const ys=gridSnapMeta?.noStretch?effectiveGridLines("y",gridSnapMeta.relativeYLines):null;
  if(xs?.length===cols+1 && ys?.length===rows+1){
    const x0=bounds.x+bounds.w*xs[col];
    const x1=bounds.x+bounds.w*xs[col+1];
    const y0=bounds.y+bounds.h*ys[row];
    const y1=bounds.y+bounds.h*ys[row+1];
    return {x:x0,y:y0,w:Math.max(1,x1-x0),h:Math.max(1,y1-y0)};
  }
  const cellW=bounds.w/cols,cellH=bounds.h/rows;
  return {x:bounds.x+col*cellW,y:bounds.y+row*cellH,w:cellW,h:cellH};
}
function cropCellCanvasVariant(source,bounds,col,row,cols,rows,variant={}){
  const g=cellGeometry(bounds,col,row,cols,rows);
  const cal=readGridCalibration();
  const insetRatio=variant.insetX ?? 0.13;
  const shiftX=variant.shiftX ?? 0;
  const shiftY=variant.shiftY ?? 0;
  // With the projection grid correctly aligned, a small top margin is enough; the bottom
  // ~40% is dropped to exclude this cell's own quantity number.
  const topRatio=variant.top ?? 0.08;
  const bottomRatio=variant.bottom ?? 0.42;
  const insetX=g.w*insetRatio;
  const top=Math.max(g.h*topRatio,g.h*cal.iconTop);
  const manualBottom=g.h*cal.iconBottom;
  const bottom=Math.max(g.h*0.38,Math.max(g.h*bottomRatio,manualBottom));
  const cropW=Math.max(2,g.w-insetX*2);
  const cropH=Math.max(2,g.h-top-bottom);
  const sx=g.x+insetX+g.w*shiftX;
  const sy=g.y+top+g.h*shiftY;
  const c=document.createElement("canvas");
  c.width=80;c.height=64;
  const ctx=c.getContext("2d");
  ctx.clearRect(0,0,c.width,c.height);
  ctx.drawImage(source,sx,sy,cropW,cropH,0,0,c.width,c.height);
  return c;
}
function buildCellDescriptorVariants(source,bounds,col,row,cols,rows){
  // Small top margins (grid is projection-aligned); bottom ~40% dropped to exclude the number.
  const variants=[
    {insetX:0.13,top:0.08,bottom:0.42,shiftX:0,shiftY:0},
    {insetX:0.15,top:0.09,bottom:0.44,shiftX:0,shiftY:0},
    {insetX:0.11,top:0.07,bottom:0.40,shiftX:0,shiftY:0},
    {insetX:0.13,top:0.11,bottom:0.46,shiftX:0,shiftY:0},
    {insetX:0.16,top:0.08,bottom:0.44,shiftX:-0.015,shiftY:0},
    {insetX:0.16,top:0.08,bottom:0.44,shiftX:0.015,shiftY:0},
    {insetX:0.12,top:0.06,bottom:0.40,shiftX:0,shiftY:-0.01}
  ];
  return variants.map(v=>iconDescriptorFromCanvas(cropCellCanvasVariant(source,bounds,col,row,cols,rows,v)));
}

function cropCellCanvas(source,bounds,col,row,cols,rows){
  return cropCellCanvasVariant(source,bounds,col,row,cols,rows,{insetX:0.13,top:0.08,bottom:0.42,shiftX:0,shiftY:0});
}


function quantityBandRectFromGeometry(g,startRatio=.80,endRatio=1.16,padLeft=.015,padRight=.015,maxY=Infinity){
  // The BDO quantity number sits at the very bottom of a slot and usually straddles
  // the slot's lower border, so the band must be allowed to extend BELOW the detected
  // cell (endRatio>1). Only clamp to the source image edge (maxY), never to the cell.
  const left=Math.max(0,Math.floor(g.x+g.w*padLeft));
  const right=Math.min(Math.ceil(g.x+g.w*(1-padRight)),Math.ceil(g.x+g.w));
  const top=Math.max(0,Math.floor(g.y+g.h*startRatio));
  const bottom=Math.min(Math.ceil(g.y+g.h*endRatio),Math.ceil(maxY));
  return {
    x:left,
    y:top,
    w:Math.max(2,right-left),
    h:Math.max(2,bottom-top),
    startRatio,endRatio,padLeft,padRight
  };
}
function cloneCanvas(src){
  const c=document.createElement("canvas");
  c.width=src.width;c.height=src.height;
  const ctx=c.getContext("2d",{willReadFrequently:true});
  ctx.drawImage(src,0,0);
  return c;
}
function preprocessQtyCanvas(src,mode="mask"){
  // BDO quantity digits are light (near-white) text over a dark icon corner.
  // Produce high-contrast black-on-white output so Tesseract reads the number cleanly.
  const c=cloneCanvas(src);
  const ctx=c.getContext("2d",{willReadFrequently:true});
  const img=ctx.getImageData(0,0,c.width,c.height),d=img.data;
  let mean=0;for(let i=0;i<d.length;i+=4)mean+=(.299*d[i]+.587*d[i+1]+.114*d[i+2]);
  mean/=Math.max(1,d.length/4);
  for(let i=0;i<d.length;i+=4){
    const r=d[i],g=d[i+1],b=d[i+2];
    const gray=.299*r+.587*g+.114*b;
    let out;
    if(mode==="mask"){
      // Hard binarize: only clearly-bright, low-saturation pixels (the white digits)
      // become black text; everything else becomes a clean white background.
      const sat=Math.max(r,g,b)-Math.min(r,g,b);
      const bright=gray>Math.max(158,mean*1.2);
      out=(bright&&sat<85)?0:255;
    }else{ // "boost"
      // Contrast-stretch around the local mean, then invert so light digits go dark.
      out=255-Math.max(0,Math.min(255,(gray-mean)*2.2+140));
    }
    d[i]=d[i+1]=d[i+2]=out;d[i+3]=255;
  }
  ctx.putImageData(img,0,0);return c;
}
// Drift-proof quantity locator: instead of trusting a fixed ratio band (which fails
// when the detected grid drifts relative to the real slots), scan the lower part of the
// cell for the horizontally-wide cluster of bright, low-saturation pixels that make up
// the white quantity text, and return a tight rectangle around it.
function locateQuantityRect(source,g,maxY=Infinity){
  const sx=Math.max(0,Math.floor(g.x));
  const sw=Math.min(Math.ceil(g.w),source.width-sx);
  // Start the search a bit higher (0.50) so the last row — whose number is compressed
  // against the image edge with no room to straddle below — isn't clipped at the top.
  const y0=Math.max(0,Math.floor(g.y+g.h*0.50));
  const y1=Math.min(Math.floor(Math.min(maxY,g.y+g.h*1.32)),source.height);
  const hh=y1-y0;
  if(hh<4||sw<4)return null;
  const cx=source.getContext("2d",{willReadFrequently:true});
  const d=cx.getImageData(sx,y0,sw,hh).data;
  const rowScore=new Array(hh).fill(0);
  for(let yy=0;yy<hh;yy++){
    let cnt=0;
    for(let xx=0;xx<sw;xx++){
      const i=(yy*sw+xx)*4,r=d[i],gg=d[i+1],b=d[i+2];
      const gray=.299*r+.587*gg+.114*b,sat=Math.max(r,gg,b)-Math.min(r,gg,b);
      if(gray>150&&sat<85)cnt++;
    }
    rowScore[yy]=cnt/sw;
  }
  const thr=0.10;
  let best=null,cur=null;
  for(let yy=0;yy<hh;yy++){
    if(rowScore[yy]>=thr){if(!cur)cur={s:yy,e:yy,sum:0};cur.e=yy;cur.sum+=rowScore[yy];}
    else{if(cur){if(!best||cur.sum>best.sum)best=cur;cur=null;}}
  }
  if(cur&&(!best||cur.sum>best.sum))best=cur;
  if(!best)return null;
  const pad=Math.round(g.h*0.06);
  const top=Math.max(y0,y0+best.s-pad);
  const bot=Math.min(y1,y0+best.e+pad+1);
  return {x:sx+Math.round(sw*0.02),y:top,w:Math.max(2,Math.round(sw*0.96)),h:Math.max(2,bot-top)};
}
function makeQuantityBandCanvas(source,g,opts={}){
  const startRatio=opts.startRatio??.80;
  const endRatio=opts.endRatio??1.16;
  const padLeft=opts.padLeft??.015;
  const padRight=opts.padRight??.015;
  const outH=opts.outH??150;
  const maxY=(typeof source?.height==="number")?source.height:Infinity;
  let rect=opts.rect||quantityBandRectFromGeometry(g,startRatio,endRatio,padLeft,padRight,maxY);
  if(opts.rectPad){
    // widen a located rect slightly for a voting variant
    const p=opts.rectPad;
    rect={x:Math.max(0,rect.x-Math.round(rect.w*p)),y:Math.max(0,rect.y-Math.round(rect.h*p)),
          w:Math.min(source.width,Math.round(rect.w*(1+2*p))),h:Math.round(rect.h*(1+2*p))};
  }
  // Preserve the band's aspect ratio when upscaling so digits are not stretched;
  // pad with a small horizontal margin so leading/trailing strokes are never touching the edge.
  const aspect=rect.w/Math.max(1,rect.h);
  const outW=opts.outW??Math.max(120,Math.round(outH*aspect));
  const marginX=Math.round(outH*.12);
  const c=document.createElement("canvas");
  c.width=outW+marginX*2;c.height=outH;
  const ctx=c.getContext("2d",{willReadFrequently:true});
  ctx.fillStyle="#050607";ctx.fillRect(0,0,c.width,c.height);
  ctx.imageSmoothingEnabled=true;
  ctx.imageSmoothingQuality="high";
  ctx.drawImage(source,rect.x,rect.y,rect.w,rect.h,marginX,0,outW,outH);
  c._qtyRect=rect;
  return c;
}
function cropQuantityCanvas(source,bounds,col,row,cols,rows){
  const g=cellGeometry(bounds,col,row,cols,rows);
  const maxY=bounds.y+bounds.h;
  // Primary path: dynamically locate the number so grid drift can't clip it.
  const located=locateQuantityRect(source,g,maxY);
  let variantsSpec;
  if(located){
    // Vote across the drift-proof located crop AND the fixed bottom bands. The located
    // crop keeps lower rows aligned; the taller fixed bands give Tesseract more context
    // on short numbers (e.g. "146") where an over-tight crop can drop thin strokes.
    variantsSpec=[
      {name:"loc",rect:located,weight:1.10},
      {name:"locPad",rect:located,rectPad:0.12,weight:1.00},
      {name:"band82",startRatio:.82,endRatio:1.16,padLeft:.010,padRight:.010,weight:1.00},
      {name:"band80",startRatio:.80,endRatio:1.17,padLeft:.006,padRight:.006,weight:0.92}
    ];
  }else{
    // Fallback: the number sits at the very bottom and straddles the lower border,
    // so the fixed bands extend below the detected cell (endRatio>1).
    variantsSpec=[
      {name:"band82",startRatio:.82,endRatio:1.16,padLeft:.010,padRight:.010,weight:1.05},
      {name:"band80",startRatio:.80,endRatio:1.17,padLeft:.006,padRight:.006,weight:1.00},
      {name:"band84",startRatio:.84,endRatio:1.14,padLeft:.010,padRight:.010,weight:.95}
    ];
  }
  const canvases=variantsSpec.map(spec=>({spec,canvas:makeQuantityBandCanvas(source,g,spec)}));
  const main=canvases[0].canvas;
  main._qtyVariantCanvases=[];
  for(const item of canvases){
    main._qtyVariantCanvases.push({label:`raw-${item.spec.name}`,canvas:item.canvas,weight:item.spec.weight});
    main._qtyVariantCanvases.push({label:`mask-${item.spec.name}`,canvas:preprocessQtyCanvas(item.canvas,"mask"),weight:item.spec.weight+.28});
    main._qtyVariantCanvases.push({label:`boost-${item.spec.name}`,canvas:preprocessQtyCanvas(item.canvas,"boost"),weight:item.spec.weight+.08});
  }
  main._qtyMeta={
    previewUrl:canvases[0].canvas.toDataURL("image/png"),
    previewRect:canvases[0].canvas._qtyRect,
    variantNames:variantsSpec.map(v=>v.name)
  };
  return main;
}


function qtyOcrVariants(qcanvas){
  // cropQuantityCanvas attaches the raw/mask/boost preprocessing variants here.
  if(qcanvas&&Array.isArray(qcanvas._qtyVariantCanvases)&&qcanvas._qtyVariantCanvases.length){
    return qcanvas._qtyVariantCanvases;
  }
  return [{label:'raw',canvas:qcanvas,weight:1}];
}
function quantityBandRect(bounds,col,row,cols,rows,startRatio=.80,endRatio=1.16){
  const g=cellGeometry(bounds,col,row,cols,rows);
  const maxY=bounds.y+bounds.h;
  return quantityBandRectFromGeometry(g,startRatio,endRatio,.015,.015,maxY);
}
function buildTintedMaskCanvas(maskCanvas,color='rgba(255,64,64,0.95)'){
  const tinted=document.createElement('canvas');
  tinted.width=maskCanvas.width;tinted.height=maskCanvas.height;
  const ictx=tinted.getContext('2d');
  ictx.drawImage(maskCanvas,0,0);
  ictx.globalCompositeOperation='source-in';
  ictx.fillStyle=color;
  ictx.fillRect(0,0,tinted.width,tinted.height);
  ictx.globalCompositeOperation='source-over';
  return tinted;
}
function ensureQtyDebugModalBindings(){
  const modal=document.querySelector('#qtyDebugModal');
  if(!modal||modal.dataset.bound)return;
  modal.dataset.bound='1';
  const close=()=>{modal.hidden=true;document.body.classList.remove('qty-debug-open')};
  document.querySelector('#qtyDebugModalClose')?.addEventListener('click',close);
  modal.querySelectorAll('[data-qty-debug-close]').forEach(el=>el.addEventListener('click',close));
  window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)close()});
}
async function showQuantityDebugPopup(rows=ocrMatches,title='Quantity OCR Debug Result'){
  ensureQtyDebugModalBindings();
  const modal=document.querySelector('#qtyDebugModal'),img=document.querySelector('#qtyDebugModalImage'),titleEl=document.querySelector('#qtyDebugModalTitle'),summary=document.querySelector('#qtyDebugModalSummary');
  if(!modal||!img||!titleEl||!summary)return;
  const file=currentStorageImageFile||document.querySelector('#ocrImageInput')?.files?.[0];
  if(!file){summary.textContent='No storage image is available for the quantity debug preview.';return;}
  const cols=Math.max(1,n(document.querySelector('#iconGridCols')?.value)||9);
  const rowsCount=Math.max(1,n(document.querySelector('#iconGridRows')?.value)||10);
  const scanned=(rows||ocrMatches||[]).filter(r=>!r.blank&&Number.isInteger(r.gridRow)&&Number.isInteger(r.gridCol)&&r.qtyScanned);
  if(!scanned.length){summary.textContent='No quantity OCR result is available yet.';return;}
  try{
    titleEl.textContent=title;
    const src=await getRawStorageCanvas(file);
    const bounds=calibratedGridBounds(src);
    const out=document.createElement('canvas');
    out.width=Math.max(1,Math.round(bounds.w));
    out.height=Math.max(1,Math.round(bounds.h));
    const ctx=out.getContext('2d');
    ctx.drawImage(src,bounds.x,bounds.y,bounds.w,bounds.h,0,0,out.width,out.height);
    const accepted=scanned.filter(r=>r.qtyAccepted&&n(r.qty)>0).length;
    const review=scanned.length-accepted;

    for(const row of scanned){
      const rect=row.qtyDebugRect||quantityBandRect(bounds,row.gridCol,row.gridRow,cols,rowsCount,.54,.98);
      const relX=rect.x-bounds.x,relY=rect.y-bounds.y;
      const qcanvas=cropQuantityCanvas(src,bounds,row.gridCol,row.gridRow,cols,rowsCount);
      const maskVariant=qtyOcrVariants(qcanvas).find(v=>String(v.label||'').includes('mask'))||qtyOcrVariants(qcanvas)[0];
      const tinted=buildTintedMaskCanvas(maskVariant.canvas,'rgba(255,42,42,0.96)');
      ctx.save();
      ctx.globalAlpha=.92;
      ctx.drawImage(tinted,relX,relY,rect.w,rect.h);
      ctx.restore();
      ctx.save();
      ctx.strokeStyle='rgba(255,72,72,.96)';
      ctx.lineWidth=Math.max(1,Math.round(out.width/360));
      ctx.strokeRect(relX+.5,relY+.5,rect.w,rect.h);
      ctx.restore();
    }

    // Title strip on image itself for quick visual verification.
    ctx.save();
    const pad=Math.max(10,Math.round(out.width*.012));
    const stripH=Math.max(32,Math.round(out.height*.052));
    ctx.fillStyle='rgba(7,11,18,.72)';
    ctx.fillRect(0,0,out.width,stripH);
    ctx.strokeStyle='rgba(204,168,88,.35)';
    ctx.strokeRect(.5,.5,out.width-1,stripH-1);
    ctx.font=`${Math.max(14,Math.round(stripH*.48))}px Georgia`;
    ctx.textBaseline='middle';
    ctx.fillStyle='#ffd789';
    ctx.fillText(`Quantity OCR Debug · ${accepted}/${scanned.length} accepted · ${review} review · red = number region sent to OCR`,pad,stripH/2);
    ctx.restore();

    img.src=out.toDataURL('image/png');
    summary.textContent=`Processed ${scanned.length} non-blank slots. Accepted: ${accepted}. Need review: ${review}. The red box now uses the safer OCR crop with extra bottom padding so you can verify that the full digits are included.`;
    modal.hidden=false;
    document.body.classList.add('qty-debug-open');
  }catch(err){
    console.error(err);
    summary.textContent=`Could not build quantity debug preview: ${err.message}`;
  }
}
function quantityResultFromOcr(result,variant){
  const raw=String(result?.data?.text||"").trim();
  const parsed=parseBestQuantityText(raw),confidence=n(result?.data?.confidence)||0;
  if(!(parsed.qty>0)||parsed.qty>999999999)return null;
  return {qty:parsed.qty,raw,token:parsed.token,confidence,variant:variant.label,parseScore:parsed.score,weight:variant.weight||1};
}
async function recognizeBestQuantity(worker,qcanvas){
  const variants=qtyOcrVariants(qcanvas),results=[];
  const runOne=async variant=>{
    const result=await worker.recognize(variant.canvas);
    const parsed=quantityResultFromOcr(result,variant);
    if(parsed)results.push(parsed);
    return parsed;
  };
  // Fast path: most BDO numbers are solved by raw + mask from the 60% band.
  const a=await runOne(variants[0]);
  const b=await runOne(variants[1]);
  if(a&&b&&a.qty===b.qty){
    const best=a.confidence>=b.confidence?a:b;
    return {...best,qty:a.qty,candidateQty:a.qty,accepted:true,agreement:2,passes:2,confidence:Math.min(100,(a.confidence+b.confidence)/2+14),score:2.15};
  }
  for(let i=2;i<variants.length;i++)await runOne(variants[i]);
  if(!results.length)return {qty:0,candidateQty:0,raw:"",token:"",confidence:0,variant:"",score:0,agreement:0,passes:variants.length,accepted:false};

  const groups=new Map();
  for(const r of results){
    if(!groups.has(r.qty))groups.set(r.qty,{qty:r.qty,list:[],vote:0});
    const g=groups.get(r.qty);g.list.push(r);g.vote+=r.weight||1;
  }
  let bestGroup=null;
  for(const g of groups.values()){
    g.list.sort((x,y)=>y.confidence-x.confidence);
    g.top=g.list[0];g.agreement=g.list.length;
    g.avg=g.list.reduce((sum,x)=>sum+x.confidence,0)/g.list.length;
    g.score=g.vote+g.avg/260+g.top.parseScore*.18;
    if(!bestGroup||g.score>bestGroup.score)bestGroup=g;
  }
  const g=bestGroup;
  // Safety first: one OCR opinion is never enough to write Storage automatically.
  const accepted=g.agreement>=2 && g.vote>=1.8;
  return {
    ...g.top,
    qty:accepted?g.qty:0,
    candidateQty:g.qty,
    accepted,
    agreement:g.agreement,
    passes:variants.length,
    confidence:Math.min(100,g.avg+(g.agreement-1)*12+g.vote*3),
    score:g.score,
    alternatives:[...groups.values()].map(x=>({qty:x.qty,count:x.agreement,vote:+x.vote.toFixed(2),confidence:Math.round(x.avg)})).sort((x,y)=>y.vote-x.vote||y.count-x.count||y.confidence-x.confidence)
  };
}

function cellContentStats(canvas){
  const ctx=canvas.getContext("2d",{willReadFrequently:true});
  const {width:w,height:h}=canvas;
  const d=ctx.getImageData(0,0,w,h).data;
  const cornerIdx=[0,(w-1)*4,((h-1)*w)*4,((h*w)-1)*4];
  let br=0,bg=0,bb=0;
  for(const k of cornerIdx){br+=d[k];bg+=d[k+1];bb+=d[k+2]}
  br/=4;bg/=4;bb/=4;
  let fg=0,lumSum=0,lumSq=0,total=0;
  for(let i=0;i<d.length;i+=4){
    const r=d[i],g=d[i+1],b=d[i+2];
    const diff=Math.sqrt((r-br)**2+(g-bg)**2+(b-bb)**2);
    if(diff>28 && Math.max(r,g,b)>22)fg++;
    const lum=(.299*r+.587*g+.114*b)/255;
    lumSum+=lum;lumSq+=lum*lum;total++;
  }
  const mean=lumSum/Math.max(1,total);
  const variance=Math.max(0,lumSq/Math.max(1,total)-mean*mean);
  const std=Math.sqrt(variance);
  const fgRatio=fg/Math.max(1,total);
  const blank=fgRatio<.045 || std<.035;
  return {fgRatio,std,blank};
}

function materialFamily(name){
  const v=String(name||"").toLowerCase();
  if(v.includes(" sap" )||v.endsWith("sap")) return "sap";
  if(v.includes("blood")) return "blood";
  if(v.includes("mushroom")) return "mushroom";
  if(v.includes("powder")) return "powder";
  if(v.includes("reagent")) return "reagent";
  if(v.includes("water")) return "water";
  if(v.includes("oil")) return "oil";
  if(v.includes("potion")||v.includes("elixir")) return "bottle";
  return "other";
}

function exactTemplateDescriptorSimilarity(a,b,family="other"){
  if(!a||!b)return {score:0};
  const parts=descriptorSimilarityDetailed(a,b,family);
  const score=parts.mask*.25+parts.fine*.22+parts.spatial*.12+parts.alphaGrid*.10+parts.edge*.10+parts.shape*.07+parts.rgb*.06+parts.hue*.03+parts.area*.03+parts.aspect*.01+parts.centroid*.01;
  return {...parts,score};
}
function bestExactTemplateScore(name,descs){
  const refs=[...(pretrainedIconSamples[name]||[]),...(adaptiveIconSamples[name]||[]).filter(x=>x?.schema>=3)];
  if(!refs.length)return {score:0,parts:null,source:"none"};
  const variants=Array.isArray(descs)?descs.filter(Boolean):[descs].filter(Boolean);
  const family=materialFamily(name);
  let best={score:0,parts:null,source:"pretrained"};
  for(const desc of variants){
    for(let i=0;i<refs.length;i++){
      const parts=exactTemplateDescriptorSimilarity(desc,refs[i],family);
      if(parts.score>best.score)best={score:parts.score,parts,source:i<(pretrainedIconSamples[name]?.length||0)?"pretrained":"added"};
    }
  }
  return best;
}
function rankIconMatches(descs){
  const variants=Array.isArray(descs)?descs.filter(Boolean):[descs].filter(Boolean);
  return scanCandidateNames().map(name=>{
    const family=materialFamily(name);
    const trained=bestExactTemplateScore(name,variants);
    const ref=iconRefLibrary.find(x=>x.name===name)||{name,icon:PRETRAINED_ITEM_BY_NAME.get(name)?.icon||"",desc:null};
    let fallback=0, fallbackParts=null;
    if(ref?.desc){
      const baseScores=variants.map(d=>descriptorSimilarityDetailed(d,ref.desc,family)).sort((a,b)=>b.score-a.score);
      fallbackParts=baseScores[0]||null;
      fallback=(baseScores[0]?.score||0)*.85+(baseScores[1]?.score||baseScores[0]?.score||0)*.15;
    }
    let score=trained.score>0 ? trained.score*.90+fallback*.10 : fallback;
    if((trained.parts?.mask||0)>.94 && (trained.parts?.fine||0)>.88)score=Math.min(1,score+.018);
    return {
      name,score,exactScore:trained.score,baseScore:fallback,learnedScore:trained.score,
      templateSource:trained.source,parts:trained.parts||fallbackParts,
      ref:{...ref,icon:PRETRAINED_ITEM_BY_NAME.get(name)?.icon||ref?.icon||""},
      family
    };
  }).sort((a,b)=>b.score-a.score);
}

function quantitiesForCells(totalCells){
  // Parsed OCR quantities are used in reading order.
  if(ocrMatches.length){
    const qs=ocrMatches.map(x=>n(x.qty)).filter(x=>Number.isFinite(x));
    if(qs.length)return qs;
  }
  const text=document.querySelector("#ocrText")?.value||"";
  return (text.match(/\d+(?:[.,]\d+)?\s*[kKmMbB]?/g)||[])
    .map(parseCompactNumber).filter(v=>v!==null);
}
function buildIconGridRows(canvas,cols,rows){
  const bounds=calibratedGridBounds(canvas);
  const quantities=quantitiesForCells(cols*rows);
  const out=[];
  for(let row=0;row<rows;row++){
    for(let col=0;col<cols;col++){
      const i=row*cols+col;
      const crop=cropCellCanvas(canvas,bounds,col,row,cols,rows);
      const stats=cellContentStats(crop);
      const descVariants=stats.blank?[]:buildCellDescriptorVariants(canvas,bounds,col,row,cols,rows);
      out.push({
        source:`Slot ${row+1}:${col+1}`,
        gridRow:row,gridCol:col,
        matched:null,qty:quantities[i]??0,
        confidence:0,iconConfidence:0,iconMargin:0,
        cropUrl:crop.toDataURL("image/png"),
        descriptor:stats.blank?null:descVariants[0],
        descriptorVariants:descVariants,
        refIcon:"",candidates:[],ambiguous:false,builtin:false,
        blank:stats.blank,fgRatio:stats.fgRatio,cellStd:stats.std,
        duplicateBlocked:false
      });
    }
  }
  return out;
}
async function previewIconGrid(){
  if(!requireLockedGrid())return;
  const file=currentStorageImageFile||document.querySelector("#ocrImageInput")?.files?.[0];
  const status=document.querySelector("#ocrStatus");
  if(!file){
    status.className="ocr-status warn";
    status.textContent="Choose a storage image first.";
    return;
  }
  const cols=Math.max(1,n(document.querySelector("#iconGridCols")?.value)||9);
  const rows=Math.max(1,n(document.querySelector("#iconGridRows")?.value)||10);

  try{
    const canvas=await getRawStorageCanvas(file);
    ocrMatches=buildIconGridRows(canvas,cols,rows);
    iconScanRows=ocrMatches.map(x=>({...x}));
    renderOcrMatches();
    status.className="ocr-status ok";
    status.textContent=`Grid preview ready: ${cols} × ${rows} = ${cols*rows} slots. Check that each preview cell contains ONE item icon.`;
  }catch(err){
    console.error(err);
    status.className="ocr-status warn";
    status.textContent=`Grid preview failed: ${err.message}`;
  }
}
async function recognizeStorageIcons(){
  if(!requireLockedGrid())return;
  const file=currentStorageImageFile||document.querySelector("#ocrImageInput")?.files?.[0];
  const status=document.querySelector("#ocrStatus");
  if(!file){status.className="ocr-status warn";status.textContent="Choose or capture a Storage image first.";return}
  try{await ensureRuntimeIconLibrary();await ensurePretrainedTooltipSamples()}catch(err){status.className="ocr-status warn";status.textContent=`Reference library init failed: ${err.message}`;return}
  const cols=Math.max(1,n(document.querySelector("#iconGridCols")?.value)||9),rows=Math.max(1,n(document.querySelector("#iconGridRows")?.value)||10);
  try{
    status.className="ocr-status";
    status.textContent=`Foreground Matcher · comparing ${cols*rows} slots against ${rawNames.length} screenshot-trained references...`;
    const canvas=await getRawStorageCanvas(file),prepared=buildIconGridRows(canvas,cols,rows);
    for(const row of prepared){
      // v19 deliberately isolates item recognition. Quantity is scanned separately.
      row.qty=0;row.qtyRaw="";row.qtyConfidence=0;row.qtyVariant="";row.qtyAccepted=false;row.qtyScanned=false;row.qtyCandidate=0;row.qtyAgreement=0;row.qtyPasses=0;row.qtyCropUrl="";
      if(row.blank||!(row.descriptorVariants?.length||row.descriptor))continue;
      const ranked=rankIconMatches(row.descriptorVariants?.length?row.descriptorVariants:row.descriptor);
      const top=ranked[0],second=ranked[1],third=ranked[2];
      row.candidates=ranked.slice(0,5).map(x=>({name:x.name,score:x.score,exact:x.exactScore,base:x.baseScore,icon:x.ref.icon,parts:x.parts,source:x.templateSource}));
      row.familyCandidate="";row.familyConfidence=0;row.familyMargin=0;
      if(!top||top.score<.46){row.matched=null;row.confidence=top?.score||0;row.iconConfidence=row.confidence;continue}
      const margin=top.score-(second?.score||0);
      row.matched=top.name;
      row.confidence=top.score;row.iconConfidence=top.score;row.iconMargin=margin;
      row.exactTemplateScore=top.exactScore||0;
      row.templateSecondScore=second?.score||0;
      row.templateSecondName=second?.name||"";
      row.refIcon=top.ref.icon;row.builtin=true;row.matchFamily=top.family;row.duplicateBlocked=false;row.learnedScore=top.exactScore||0;
      // Item-only review rules: score + separation between Top1 and Top2.
      let ambiguous=top.score<.70 || margin<.030;
      if((top.exactScore||0)>.86 && margin>=.020)ambiguous=false;
      if((top.parts?.mask||0)<.72 || (top.parts?.fine||0)<.62)ambiguous=true;
      if(third && top.score-third.score<.020)ambiguous=true;
      row.ambiguous=ambiguous;
    }
    iconScanRows=prepared;ocrMatches=prepared.map(x=>({...x}));renderOcrMatches();
    const matched=prepared.filter(r=>r.matched&&!r.blank).length;
    const confident=prepared.filter(r=>r.matched&&!r.blank&&!r.ambiguous).length;
    const ambiguousCount=prepared.filter(r=>r.ambiguous).length;
    const unknownCount=prepared.filter(r=>!r.blank&&!r.matched).length;
    status.className=confident?"ocr-status ok":"ocr-status warn";
    status.textContent=`Foreground Template Scan: ${matched} candidate(s) · ${confident} confident · ${ambiguousCount} review · ${unknownCount} unknown. Quantity intentionally skipped in v19.1.`;
  }catch(err){console.error(err);status.className="ocr-status warn";status.textContent=`Exact template recognition failed: ${err.message}`}
}


async function scanQuantitiesPerCell(){
  if(!requireLockedGrid())return;
  const file=currentStorageImageFile||document.querySelector("#ocrImageInput")?.files?.[0];
  const status=document.querySelector("#ocrStatus");
  if(!file){status.className="ocr-status warn";status.textContent="Choose or capture a Storage image first.";return}
  if(!window.Tesseract){status.className="ocr-status warn";status.textContent="Tesseract.js is unavailable. Check internet connection.";return}

  const cols=Math.max(1,n(document.querySelector("#iconGridCols")?.value)||9);
  const rows=Math.max(1,n(document.querySelector("#iconGridRows")?.value)||10);
  let worker=null;
  try{
    const canvas=await getRawStorageCanvas(file),bounds=calibratedGridBounds(canvas);
    const prepared=(ocrMatches.length===cols*rows && ocrMatches.every(r=>Number.isInteger(r.gridRow)&&Number.isInteger(r.gridCol)))
      ? ocrMatches : buildIconGridRows(canvas,cols,rows);
    worker=await Tesseract.createWorker("eng");
    await worker.setParameters({
      tessedit_char_whitelist:"0123456789.KkMm",
      tessedit_pageseg_mode:"7",
      preserve_interword_spaces:"0",
      user_defined_dpi:"300",
      classify_bln_numeric_mode:"1"
    });
    const targets=prepared.filter(r=>!r.blank);
    let found=0,review=0;
    for(let i=0;i<targets.length;i++){
      const row=targets[i];
      status.className="ocr-status";
      status.textContent=`Quantity Reader v2 · ${i+1}/${targets.length} · ${row.source}`;
      const qcanvas=cropQuantityCanvas(canvas,bounds,row.gridCol,row.gridRow,cols,rows);
      const best=await recognizeBestQuantity(worker,qcanvas);
      row.qtyScanned=true;row.qtyAccepted=!!best.accepted;row.qty=best.accepted?(best.qty||0):0;
      row.qtyCandidate=best.candidateQty||0;row.qtyRaw=best.raw||"";row.qtyConfidence=best.confidence||0;
      row.qtyVariant=best.variant||"";row.qtyAgreement=best.agreement||0;row.qtyPasses=best.passes||0;
      row.qtyAlternatives=best.alternatives||[];row.qtyCropUrl=qcanvas._qtyMeta?.previewUrl||qcanvas.toDataURL("image/png");row.qtyDebugRect=qcanvas._qtyMeta?.previewRect||null;
      if(row.qtyAccepted&&row.qty>0)found++;else review++;
      if(i%4===0)renderOcrMatches();
    }
    ocrMatches=prepared;iconScanRows=prepared.map(x=>({...x}));renderOcrMatches();
    status.className=found?"ocr-status ok":"ocr-status warn";
    status.textContent=`Quantity Reader v2 complete · ${found}/${targets.length} accepted · ${review} need review. Uncertain values were left blank.`;
    await showQuantityDebugPopup(prepared,'Quantity OCR Debug Result');
  }catch(err){
    console.error(err);status.className="ocr-status warn";status.textContent=`Quantity Reader v2 failed: ${err.message}`;
  }finally{if(worker)await worker.terminate().catch(()=>{});}
}

async function scanQuantitiesForCurrentMatches(){
  if(!requireLockedGrid())return {found:0,scanned:0,review:0};
  const file=currentStorageImageFile||document.querySelector("#ocrImageInput")?.files?.[0];
  const status=document.querySelector("#ocrStatus");
  if(!file)return {found:0,scanned:0,review:0};
  if(!window.Tesseract)return {found:0,scanned:0,review:0,unavailable:true};

  const cols=Math.max(1,n(document.querySelector("#iconGridCols")?.value)||9);
  const rows=Math.max(1,n(document.querySelector("#iconGridRows")?.value)||10);
  const canvas=await getRawStorageCanvas(file),bounds=calibratedGridBounds(canvas);
  // Quantity recognition is independent from material accuracy: scan every non-blank slot.
  const targets=ocrMatches.filter(r=>!r.blank);
  if(!targets.length)return {found:0,scanned:0,review:0};

  let worker=null,found=0,review=0;
  try{
    worker=await Tesseract.createWorker("eng");
    await worker.setParameters({
      tessedit_char_whitelist:"0123456789.KkMm",
      tessedit_pageseg_mode:"7",
      preserve_interword_spaces:"0",
      user_defined_dpi:"300",
      classify_bln_numeric_mode:"1"
    });
    for(let i=0;i<targets.length;i++){
      const row=targets[i];
      status.className="ocr-status";
      status.textContent=`Quick Scan · Quantity Reader v2 ${i+1}/${targets.length} · ${row.source}`;
      const qcanvas=cropQuantityCanvas(canvas,bounds,row.gridCol,row.gridRow,cols,rows);
      const best=await recognizeBestQuantity(worker,qcanvas);
      row.qtyScanned=true;row.qtyAccepted=!!best.accepted;row.qty=best.accepted?(best.qty||0):0;
      row.qtyCandidate=best.candidateQty||0;row.qtyRaw=best.raw||"";row.qtyConfidence=best.confidence||0;
      row.qtyVariant=best.variant||"";row.qtyAgreement=best.agreement||0;row.qtyPasses=best.passes||0;
      row.qtyAlternatives=best.alternatives||[];row.qtyCropUrl=qcanvas._qtyMeta?.previewUrl||qcanvas.toDataURL("image/png");row.qtyDebugRect=qcanvas._qtyMeta?.previewRect||null;
      if(row.qtyAccepted&&row.qty>0)found++;else review++;
      if(i%5===0)renderOcrMatches();
    }
  }finally{if(worker)await worker.terminate().catch(()=>{});}
  renderOcrMatches();
  await showQuantityDebugPopup(ocrMatches,'Quick Scan · Quantity OCR Debug');
  return {found,scanned:targets.length,review};
}

function applyScannedStock(name,qty,replace=false){
  if(state.raw?.[name]){
    state.raw[name].have=replace?qty:n(state.raw[name].have)+qty;
    return true;
  }
  const elixir=ELIXIR_CATALOG_BY_NAME.get(name);
  if(elixir&&state.elixirs?.[elixir.baseName]){
    const field=elixir.grade==="higher"?"blueStock":"greenStock";
    state.elixirs[elixir.baseName][field]=replace?qty:n(state.elixirs[elixir.baseName][field])+qty;
    return true;
  }
  if(DRAUGHT_META_BY_NAME.has(name)&&state.draughtStock?.[name]!=null){
    state.draughtStock[name]=replace?qty:n(state.draughtStock[name])+qty;
    return true;
  }
  // Harmony Special and the five extra Harmony Elixir pairs are scan-recognizable
  // but are not stock-managed by the current planner yet.
  return false;
}
function applyQuickScanConfidentMatches(){
  const threshold=Math.max(.5,Math.min(.99,n(document.querySelector("#iconAutoThreshold")?.value)/100||.90));
  const replace=document.querySelector("#ocrReplaceMode")?.checked;
  const safe=ocrMatches.filter(r=>
    r.matched&&!r.blank&&!r.ambiguous&&!r.duplicateBlocked&&
    r.qty>0&&r.confidence>=threshold&&r.iconMargin>=.018&&(r.qtyConfidence==null||r.qtyConfidence>=42)
  );
  let applied=0;
  for(const m of safe)if(applyScannedStock(m.matched,m.qty,replace))applied++;
  if(applied){saveState();renderAll()}
  return applied;
}
async function quickScanCurrentGrid(){
  if(quickScanRunning)return;
  const status=document.querySelector("#ocrStatus");
  if(!requireLockedGrid())return;
  quickScanRunning=true;
  const btn=document.querySelector("#useCropBtn");
  if(btn)btn.disabled=true;
  try{
    status.className="ocr-status";
    status.textContent=`Template Scan 1/2 · loading ${scanScopeItems().length} ${SCAN_SCOPE_LABELS[scanLibraryScope]} references...`;
    await ensureRuntimeIconLibrary();
    await ensurePretrainedTooltipSamples();
    status.textContent=`Template Scan 2/2 · matching ${scanScopeItems().length} active references per slot...`;
    await recognizeStorageIcons();
    const matched=ocrMatches.filter(r=>r.matched&&!r.blank).length;
    const confident=ocrMatches.filter(r=>r.matched&&!r.blank&&!r.ambiguous).length;
    const ambiguous=ocrMatches.filter(r=>r.ambiguous).length;
    status.textContent="Quantity Reader v2 · scanning stack text from every non-blank cell...";
    const qtyResult=await scanQuantitiesForCurrentMatches();
    status.className=(confident||qtyResult.found)?"ocr-status ok":"ocr-status warn";
    status.textContent=qtyResult.unavailable
      ? `Scan done · ${matched} item candidate(s) · quantity OCR unavailable · 🔒 precision grid preserved.`
      : `Scan done · ${matched} item candidate(s) · ${confident} item confident · ${ambiguous} item review · quantity ${qtyResult.found}/${qtyResult.scanned} accepted${qtyResult.review?` · ${qtyResult.review} qty review`:""} · 🔒 precision grid preserved.`;
  }catch(err){
    console.error(err);
    status.className="ocr-status warn";
    status.textContent=`Template Scan failed: ${err.message}`;
  }finally{
    quickScanRunning=false;
    if(btn)btn.disabled=false;
  }
}
async function quickScanSelection(){
  const original=document.querySelector("#screenOriginalCanvas");
  // v20.0.1: once a precision grid is locked, Quick Scan MUST consume that exact
  // grid. Do not rebuild/re-snap from the original crop, because that would erase
  // X/Y scale, offsets, Precision Detect results, and manually dragged lines.
  if(!gridCropLocked && cropSelection && original?.width){
    await useSelectedScreenArea();
  }
  if(!gridCropLocked){
    const status=document.querySelector("#ocrStatus");
    if(status){status.className="ocr-status warn";status.textContent="Grid is not locked. Capture/re-select the 9×10 Storage grid first."}
    updateGridLockStateBadge();
    return;
  }
  updateGridLockStateBadge(true);
  await quickScanCurrentGrid();
  updateGridLockStateBadge(true);
}

function compute(){
  const batches=ceil(state.target/10);
  const harmonyOutput=batches*10;
  const draughtNeed=batches*10;

  const draughtRows=Object.keys(DATA.draughtGroups).map(name=>{
    const stock=n(state.draughtStock[name]);
    const shortage=Math.max(draughtNeed-stock,0);
    return {name,need:draughtNeed,stock,shortage,usable:Math.min(stock,draughtNeed),status:shortage===0?"READY":"MISSING"};
  });

  const elixirRows=[];
  const ingredientNeed={};
  let blueReagentNeed=0;

  for(const [draught,elist] of Object.entries(DATA.draughtGroups)){
    for(const elixir of elist){
      const entry=state.elixirs[elixir]||{};
      const needEq=batches*30;
      const greenStock=n(entry.greenStock);
      const blueStock=n(entry.blueStock);
      const blueUpgrade=n(entry.blueUpgrade);
      const blueTotal=blueStock+blueUpgrade;
      const greenSaved=blueTotal*3;
      const greenCraft=Math.max(needEq-greenStock-greenSaved,0);
      const attempts=state.avgOutput>0?ceil(greenCraft/state.avgOutput):0;
      blueReagentNeed += blueUpgrade;
      for(const [ing,qty] of DATA.recipes[elixir]){
        ingredientNeed[ing]=(ingredientNeed[ing]||0)+(qty*attempts);
      }
      elixirRows.push({
        draught,elixir,blueName:DATA.blueNames[elixir],needEq,greenStock,blueStock,blueUpgrade,
        blueTotal,greenSaved,greenCraft,attempts,status:greenCraft===0?"READY":"NEED GREEN"
      });
    }
  }
  ingredientNeed["Spellbound Catalyst"]=batches*50;
  ingredientNeed["Blue Reagent"]=blueReagentNeed;

  const rawRows=rawNames.map(name=>{
    const need=n(ingredientNeed[name]);
    const entry=state.raw[name]||{};
    const have=n(entry.have);
    const price=name==="Blue Reagent"?n(state.bluePrice):n(entry.price);
    const shortage=Math.max(need-have,0);
    const cost=shortage*price;
    return {name,need,have,shortage,price,cost};
  });

  const totalCost=rawRows.reduce((s,r)=>s+r.cost,0);
  const totalRawNeed=rawRows.reduce((s,r)=>s+r.need,0);
  const totalHave=rawRows.reduce((s,r)=>s+r.have,0);
  const totalShortage=rawRows.reduce((s,r)=>s+r.shortage,0);
  const costPerHarmony=harmonyOutput?totalCost/harmonyOutput:0;
  const rawCost=rawRows.filter(r=>!["Blue Reagent","Spellbound Catalyst"].includes(r.name)).reduce((s,r)=>s+r.cost,0);
  const blueCost=rawRows.find(r=>r.name==="Blue Reagent")?.cost||0;
  const catalystCost=rawRows.find(r=>r.name==="Spellbound Catalyst")?.cost||0;

  const draughtNeedTotal=draughtRows.reduce((s,r)=>s+r.need,0);
  const draughtUsable=draughtRows.reduce((s,r)=>s+r.usable,0);
  const draughtReadiness=draughtNeedTotal?Math.min(100,draughtUsable/draughtNeedTotal*100):100;

  const storageCovered=rawRows.reduce((s,r)=>s+Math.min(r.have,r.need),0);
  const storageReadiness=totalRawNeed?Math.min(100,storageCovered/totalRawNeed*100):100;

  const elixirNeedTotal=elixirRows.reduce((s,r)=>s+r.needEq,0);
  const elixirCovered=elixirRows.reduce((s,r)=>s+Math.min(r.needEq,r.greenStock+r.greenSaved),0);
  const elixirReadiness=elixirNeedTotal?Math.min(100,elixirCovered/elixirNeedTotal*100):100;

  return {
    batches,harmonyOutput,draughtNeed,draughtRows,elixirRows,rawRows,totalCost,totalRawNeed,totalHave,totalShortage,
    costPerHarmony,rawCost,blueCost,catalystCost,blueReagentNeed,draughtReadiness,storageReadiness,elixirReadiness
  };
}
function setVal(obj,key,value){obj[key]=Math.max(0,n(value));saveState();renderAll()}

function renderDashboard(c){
  document.querySelector("#targetInput").value=state.target;
  document.querySelector("#batchDisplay").value=c.batches;
  document.querySelector("#avgOutputInput").value=state.avgOutput;
  document.querySelector("#taxInput").value=state.tax;
  document.querySelector("#bluePriceInput").value=state.bluePrice;
  const dashboardPriceInput=document.querySelector("#dashboardHarmonyPriceInput");if(dashboardPriceInput)dashboardPriceInput.value=state.harmonyPrice;
  document.querySelector("#kpiTarget").textContent=fmt(state.target);
  document.querySelector("#kpiOutput").textContent=fmt(c.harmonyOutput);
  document.querySelector("#kpiCost").textContent=fmt(c.totalCost);
  document.querySelector("#kpiCostPer").textContent=fmt(c.costPerHarmony);
  document.querySelector("#kpiShortage").textContent=fmt(c.rawRows.filter(r=>r.shortage>0).length);

  const setProgress=(idText,idBar,value)=>{
    const pct=Math.max(0,Math.min(100,value));
    document.querySelector(idText).textContent=`${pct.toFixed(1)}%`;
    document.querySelector(idBar).style.width=`${pct}%`;
  };
  setProgress("#draughtProgressText","#draughtProgressBar",c.draughtReadiness);
  setProgress("#storageProgressText","#storageProgressBar",c.storageReadiness);
  setProgress("#elixirProgressText","#elixirProgressBar",c.elixirReadiness);

  const headerTarget=document.querySelector("#headerHarmonyTarget");if(headerTarget)headerTarget.textContent=fmt(state.target);
  const headerStorage=document.querySelector("#headerStorageReady");if(headerStorage)headerStorage.textContent=`${c.storageReadiness.toFixed(1)}%`;
  const headerElixir=document.querySelector("#headerElixirReady");if(headerElixir)headerElixir.textContent=`${c.elixirReadiness.toFixed(1)}%`;
  const headerScan=document.querySelector("#headerScanReady");if(headerScan)headerScan.textContent=`${rawNames.length}/${rawNames.length}`;

  const componentRoot=document.querySelector("#harmonyComponentGrid");
  if(componentRoot){
    componentRoot.innerHTML=DRAUGHT_META.map(meta=>{
      const r=c.draughtRows.find(x=>x.name===meta.name)||{name:meta.name,need:0,stock:0,shortage:0,status:"MISSING"};
      return `<article class="harmony-component-card tone-${meta.tone} ${r.shortage===0?'ready':'missing'}">
        <div class="component-art"><img src="${meta.image}" alt="${meta.name}"></div>
        <div class="component-copy"><h4>${meta.name}</h4><span class="component-market">Market ${money(meta.marketPrice)}</span></div>
        <div class="component-stats">
          <div><span>Need</span><strong>${fmt(r.need)}</strong></div>
          <label><span>In Storage</span><input data-component-stock="${meta.name}" type="number" min="0" value="${r.stock}"></label>
          <div><span>Missing</span><strong class="${r.shortage?'shortage':'ok'}">${fmt(r.shortage)}</strong></div>
        </div>
      </article>`;
    }).join("");
    componentRoot.querySelectorAll("[data-component-stock]").forEach(inp=>{
      inp.onchange=e=>setVal(state.draughtStock,e.target.dataset.componentStock,e.target.value);
    });
  }

  const dtable=document.querySelector("#draughtTable");
  dtable.innerHTML=`<thead><tr><th>Draught</th><th>Need</th><th>Stock</th><th>Shortage</th><th>Usable</th><th>Status</th></tr></thead><tbody>${
    c.draughtRows.map(r=>`<tr>
      <td>${r.name}</td><td>${fmt(r.need)}</td>
      <td><input class="cell-input" data-draught="${r.name}" value="${r.stock}" type="number" min="0"></td>
      <td class="${r.shortage?'shortage':'ok'}">${fmt(r.shortage)}</td><td>${fmt(r.usable)}</td>
      <td class="${r.status==="READY"?'ok':'shortage'}"><span class="status-pill">${r.status}</span></td>
    </tr>`).join("")
  }</tbody>`;

  [...dtable.querySelectorAll("[data-draught]")].forEach(inp=>{
    inp.onchange=e=>setVal(state.draughtStock,e.target.dataset.draught,e.target.value);
  });

  const topRaw=[...c.rawRows].sort((a,b)=>b.shortage-a.shortage).slice(0,10);
  document.querySelector("#shortageTable").innerHTML=`<thead><tr><th>Material</th><th>Need</th><th>Have</th><th>Shortage</th></tr></thead><tbody>${
    topRaw.map(r=>`<tr><td>${r.name}</td><td>${fmt(r.need)}</td><td>${fmt(r.have)}</td><td class="${r.shortage?'shortage':'ok'}">${fmt(r.shortage)}</td></tr>`).join("")
  }</tbody>`;

  document.querySelector("#blueSummaryTable").innerHTML=`<thead><tr><th>Blue Elixir</th><th>Need Eq</th><th>Stock</th><th>Upgrade</th><th>Green Saved</th><th>Status</th></tr></thead><tbody>${
    c.elixirRows.slice(0,5).map(r=>`<tr><td>${r.blueName}</td><td>${fmt(r.needEq)}</td><td class="blue">${fmt(r.blueStock)}</td><td class="blue">${fmt(r.blueUpgrade)}</td><td>${fmt(r.greenSaved)}</td><td class="${r.status==="READY"?'ok':'shortage'}"><span class="status-pill">${r.status}</span></td></tr>`).join("")
  }</tbody>`;

  const pct=(v)=>c.totalCost?`${(v/c.totalCost*100).toFixed(1)}%`:"0.0%";
  document.querySelector("#costSummary").innerHTML=[
    ["Raw materials",money(c.rawCost),pct(c.rawCost)],
    ["Blue Reagent",money(c.blueCost),pct(c.blueCost)],
    ["Spellbound Catalyst",money(c.catalystCost),pct(c.catalystCost)],
    ["TOTAL",money(c.totalCost),"100%"],
  ].map((r,i)=>`<div class="summary-row ${i===3?'total':''}"><span>${r[0]}</span><strong>${r[1]} · ${r[2]}</strong></div>`).join("");

  document.querySelector("#rawSummary").innerHTML=[
    ["Total raw need",fmt(c.totalRawNeed),""],
    ["Have in storage",fmt(c.totalHave),""],
    ["Shortage",fmt(c.totalShortage),"bad"],
    ["Shortage cost",money(c.totalCost),"bad"],
    ["Blue Reagent need",fmt(c.blueReagentNeed),""],
  ].map(r=>`<div class="summary-row ${r[2]}"><span>${r[0]}</span><strong>${r[1]}</strong></div>`).join("");

  const draughtShort=c.draughtRows.reduce((s,r)=>s+r.shortage,0);
  document.querySelector("#overviewSummary").innerHTML=[
    ["Harmony output",fmt(c.harmonyOutput),""],
    ["Draught shortage",fmt(draughtShort),draughtShort?"bad":""],
    ["Silver missing",money(c.totalCost),c.totalCost?"bad":""],
    ["Blue Reagent",fmt(c.blueReagentNeed),""],
    ["Catalyst",fmt(c.rawRows.find(r=>r.name==="Spellbound Catalyst")?.need||0),""],
    ["Status",draughtShort===0&&c.totalShortage===0?"READY":"MISSING MATERIALS",draughtShort===0&&c.totalShortage===0?"":"bad"],
  ].map(r=>`<div class="summary-row ${r[2]}"><span>${r[0]}</span><strong>${r[1]}</strong></div>`).join("");

  // v20.4 dashboard presentation layer. The selected Harmony Special is a UI/catalog choice;
  // the existing cost engine remains unchanged until per-variant recipe data is supplied.
  const selected=HARMONY_SPECIALS.find(x=>x.id===state.harmonySpecial)||HARMONY_SPECIALS[0];
  const selectedName=document.querySelector("#selectedHarmonyName");
  const selectedMode=document.querySelector("#selectedHarmonyMode");
  if(selectedName)selectedName.textContent=selected.name;
  if(selectedMode){selectedMode.textContent=selected.mode;selectedMode.classList.toggle("immortal",selected.mode==="IMMORTAL")}
  const selectedImage=document.querySelector("#selectedHarmonyImage");
  if(selectedImage){selectedImage.src=selected.image;selectedImage.alt=selected.name;}
  const bottleWrap=document.querySelector(".harmony-bottle-wrap");
  if(bottleWrap){bottleWrap.dataset.tone=selected.tone;bottleWrap.classList.toggle("immortal",selected.mode==="IMMORTAL");}
  document.querySelectorAll("[data-harmony-special]").forEach(btn=>btn.classList.toggle("active",btn.dataset.harmonySpecial===selected.id));

  const setText=(selector,value)=>{const el=document.querySelector(selector);if(el)el.textContent=value};
  setText("#dashCraftable",fmt(c.harmonyOutput));
  setText("#dashTotalCost",fmt(c.totalCost));
  setText("#dashCostPer",fmt(c.costPerHarmony));
  const outputGross=n(state.harmonyPrice)*c.harmonyOutput;
  const outputNet=outputGross*(1-Math.max(0,Math.min(100,n(state.tax)))/100);
  const dashProfit=outputNet-c.totalCost;
  setText("#dashOutputValue",fmt(outputNet));
  setText("#dashProfit",fmt(dashProfit));
  const dashProfitEl=document.querySelector("#dashProfit");
  if(dashProfitEl){dashProfitEl.classList.toggle("negative",dashProfit<0);dashProfitEl.classList.toggle("positive",dashProfit>=0)}
  const basePriceEl=document.querySelector("#selectedHarmonyBasePrice");
  if(basePriceEl)basePriceEl.textContent=fmt(selected.basePrice||0);
  const variantEl=document.querySelector("#selectedHarmonyVariant");
  if(variantEl)variantEl.textContent=selected.region==="Base"?selected.mode:`PARTY / ${selected.region.toUpperCase()}`;
  const regionEl=document.querySelector("#selectedHarmonyRegion");
  if(regionEl)regionEl.textContent=selected.mode==="IMMORTAL"?`Immortal · ${selected.region}`:selected.region;
}
function renderElixirs(c){
  const container=document.querySelector("#elixirGroups");
  container.innerHTML=Object.entries(DATA.draughtGroups).map(([draught,elist])=>{
    const rows=elist.map(name=>c.elixirRows.find(r=>r.elixir===name));
    return `<section class="group-card">
      <div class="group-title">${draught}</div>
      <div class="table-wrap"><table><thead><tr>
        <th>Green Elixir</th><th>Blue Elixir</th><th>Need Eq</th><th>Green Stock</th>
        <th>Blue Stock</th><th>Blue Upgrade</th><th>Green Craft</th><th>Attempts</th><th>Status</th>
      </tr></thead><tbody>${rows.map(r=>`<tr>
        <td>${r.elixir}</td><td class="blue">${r.blueName}</td><td>${fmt(r.needEq)}</td>
        <td><input type="number" min="0" class="cell-input" data-elixir="${r.elixir}" data-field="greenStock" value="${r.greenStock}"></td>
        <td><input type="number" min="0" class="cell-input" data-elixir="${r.elixir}" data-field="blueStock" value="${r.blueStock}"></td>
        <td><input type="number" min="0" class="cell-input" data-elixir="${r.elixir}" data-field="blueUpgrade" value="${r.blueUpgrade}"></td>
        <td class="${r.greenCraft?'shortage':'ok'}">${fmt(r.greenCraft)}</td><td>${fmt(r.attempts)}</td>
        <td class="${r.status==="READY"?'ok':'shortage'}">${r.status}</td>
      </tr>`).join("")}</tbody></table></div>
    </section>`;
  }).join("");
  [...container.querySelectorAll("[data-elixir]")].forEach(inp=>{
    inp.onchange=e=>{
      const {elixir,field}=e.target.dataset;
      state.elixirs[elixir][field]=Math.max(0,n(e.target.value));saveState();renderAll();
    };
  });
}
function buildStorageRows(c){
  const rows=[];
  for(const r of c.rawRows){
    // Storage keeps only the agreed common raw bloods; crafted bloods belong to Alchemy Intermediates.
    if(/ Blood$/i.test(r.name) && !ALCHEMY_INTERMEDIATES.has(r.name) && !COMMON_RAW_BLOODS.has(r.name)) continue;
    rows.push({...r,kind:"raw",key:r.name,group:storageGroupForRaw(r.name),subtitle:materialCategory(r.name),icon:materialIcon(r.name)});
  }
  const elixirNeedByBase=new Map(c.elixirRows.map(r=>[r.elixir,r]));
  for(const meta of ELIXIR_CATALOG){
    const base=meta.baseName;
    const entry=state.elixirs[base]||{};
    const plan=elixirNeedByBase.get(base);
    const higher=meta.grade==="higher";
    const have=higher?n(entry.blueStock):n(entry.greenStock);
    const need=higher?0:n(plan?.needEq);
    const shortage=higher?0:Math.max(need-n(entry.greenStock)-n(entry.blueStock)*3,0);
    const price=n(state.elixirPrices?.[meta.name]);
    rows.push({
      name:meta.name,kind:higher?"elixir-high":"elixir-normal",key:base,group:"Elixirs",
      subtitle:higher?`Higher Grade · ${meta.draught}`:`Normal · ${meta.draught}`,
      optional:higher,have,need,shortage,price,cost:shortage*price,icon:meta.icon
    });
  }
  for(const d of c.draughtRows){
    const meta=DRAUGHT_META_BY_NAME.get(d.name)||{};
    const price=n(state.draughtPrices?.[d.name] ?? meta.marketPrice);
    rows.push({name:d.name,kind:"draught",key:d.name,group:"Draughts",subtitle:"Harmony Component",have:d.stock,need:d.need,shortage:d.shortage,price,cost:d.shortage*price,icon:meta.image});
  }
  return rows;
}

function setStorageHave(row,value){
  value=Math.max(0,n(value));
  if(row.kind==="raw") state.raw[row.key].have=value;
  else if(row.kind==="elixir-normal") state.elixirs[row.key].greenStock=value;
  else if(row.kind==="elixir-high") state.elixirs[row.key].blueStock=value;
  else if(row.kind==="draught") state.draughtStock[row.key]=value;
  saveState();renderAll();
}
function setStoragePrice(row,value){
  value=Math.max(0,n(value));
  if(row.kind==="raw"){
    if(row.name==="Blue Reagent") state.bluePrice=value;
    else state.raw[row.key].price=value;
  }else if(row.kind==="elixir-normal"||row.kind==="elixir-high") state.elixirPrices[row.name]=value;
  else if(row.kind==="draught") state.draughtPrices[row.name]=value;
  saveState();renderAll();
}

function renderRaw(c){
  const storageRows=buildStorageRows(c);
  const normalized=rawSearch.trim().toLowerCase();
  const filtered=storageRows.filter(r=>{
    if(normalized && !`${r.name} ${r.subtitle||""} ${r.group}`.toLowerCase().includes(normalized)) return false;
    if(rawCategory!=="all" && r.group!==rawCategory) return false;
    if(rawFilter==="shortage" && r.shortage<=0) return false;
    if(rawFilter==="stock" && r.have<=0) return false;
    if(rawFilter==="no-price" && !(r.shortage>0 && r.price<=0)) return false;
    return true;
  });

  const totalUnits=storageRows.reduce((sum,r)=>sum+r.have,0);
  const marketValue=storageRows.reduce((sum,r)=>sum+r.have*r.price,0);
  const totalNeed=storageRows.reduce((sum,r)=>sum+r.need,0);
  const covered=storageRows.reduce((sum,r)=>sum+Math.min(r.have,r.need),0);
  const coverage=totalNeed?Math.min(100,covered/totalNeed*100):100;
  document.querySelector("#storageCount").textContent=storageRows.length;
  const storageUnits=document.querySelector("#storageUnits");if(storageUnits)storageUnits.textContent=fmt(totalUnits);
  const storageMarket=document.querySelector("#storageMarketValue");if(storageMarket)storageMarket.textContent=fmt(marketValue);
  const storageCoverage=document.querySelector("#storageCoverage");if(storageCoverage)storageCoverage.textContent=`${coverage.toFixed(1)}%`;
  const shortEl=document.querySelector("#storageShortCount");if(shortEl)shortEl.textContent=storageRows.filter(r=>r.shortage>0).length;
  const noPrice=document.querySelector("#storageNoPriceCount");if(noPrice)noPrice.textContent=storageRows.filter(r=>r.shortage>0&&r.price<=0).length;
  document.querySelector("#rawResultCount").textContent=filtered.length;

  const catRoot=document.querySelector("#rawCategoryList");
  if(catRoot){
    const buttons=[{name:"all",label:"All Items",count:storageRows.length},...STORAGE_GROUP_ORDER.map(name=>({name,label:name,count:storageRows.filter(r=>r.group===name).length}))];
    catRoot.innerHTML=buttons.map(x=>`<button type="button" class="raw-category-btn ${rawCategory===x.name?'active':''}" data-category="${x.name}"><span>${x.label}</span><strong>${x.count}</strong></button>`).join("");
    catRoot.querySelectorAll("[data-category]").forEach(btn=>btn.onclick=()=>{rawCategory=btn.dataset.category;rawPage=1;renderRaw(compute())});
  }

  const headline=document.querySelector(".storage-table-headline span");
  if(headline) headline.textContent=rawCategory==="all"?"ALL STORAGE ITEMS":rawCategory.toUpperCase();
  const headlineNote=document.querySelector(".storage-table-headline small");
  if(headlineNote) headlineNote.textContent=rawCategory==="Elixirs"?"20 Normal + 20 Higher Grade · Higher Grade is optional.":rawCategory==="Draughts"?"Five Harmony component draughts · stock syncs with Dashboard.":rawCategory==="Alchemy Intermediates"?"Reagents, crafted bloods, catalysts and oils.":rawCategory==="Raw Materials"?"Gathered/base materials · only common raw bloods are kept.":"One Storage source of truth for the full Harmony crafting chain.";

  const maxPage=Math.max(1,Math.ceil(filtered.length/rawPageSize));
  rawPage=Math.min(maxPage,Math.max(1,rawPage));
  const from=(rawPage-1)*rawPageSize;
  const pageRows=filtered.slice(from,from+rawPageSize);
  const table=document.querySelector("#rawTable");
  table.innerHTML=`<thead><tr>
    <th>Item</th><th>In Storage</th><th>Need</th><th>Shortage</th><th>Market Price (Silver)</th><th>Market Value</th>
  </tr></thead><tbody>${pageRows.map((r,i)=>`<tr>
    <td>${storageItemCell(r)}</td>
    <td><input class="cell-input storage-have-input" data-storage-row="${i}" data-field="have" type="number" min="0" value="${r.have}"></td>
    <td class="storage-need-number">${r.optional?'<span class="storage-optional-text">OPTIONAL</span>':fmt(r.need)}</td>
    <td class="${r.shortage?'shortage':'ok'}">${r.optional?'—':fmt(r.shortage)}</td>
    <td><input class="cell-input price storage-price-input" data-storage-row="${i}" data-field="price" type="number" min="0" value="${r.price}"></td>
    <td class="storage-market-number">${money(r.have*r.price)}</td>
  </tr>`).join("")}</tbody>`;

  table.querySelectorAll("[data-storage-row]").forEach(inp=>{
    inp.onchange=e=>{const row=pageRows[n(e.target.dataset.storageRow)];if(!row)return;e.target.dataset.field==="have"?setStorageHave(row,e.target.value):setStoragePrice(row,e.target.value)};
  });

  const pageSize=document.querySelector("#rawPageSize");
  if(pageSize){pageSize.value=String(rawPageSize);pageSize.onchange=e=>{rawPageSize=Math.max(1,n(e.target.value)||10);rawPage=1;renderRaw(compute())};}
  const pager=document.querySelector("#rawPager");
  if(pager){
    const visible=[];for(let p=1;p<=maxPage;p++){if(p===1||p===maxPage||Math.abs(p-rawPage)<=2)visible.push(p)}
    let html=`<button ${rawPage<=1?'disabled':''} data-page="${rawPage-1}">‹</button>`;let last=0;
    for(const p of visible){if(last&&p-last>1)html+=`<span>…</span>`;html+=`<button class="${p===rawPage?'active':''}" data-page="${p}">${p}</button>`;last=p;}
    html+=`<button ${rawPage>=maxPage?'disabled':''} data-page="${rawPage+1}">›</button>`;pager.innerHTML=html;
    pager.querySelectorAll("[data-page]").forEach(btn=>btn.onclick=()=>{rawPage=Math.max(1,Math.min(maxPage,n(btn.dataset.page)));renderRaw(compute())});
  }
  const info=document.querySelector("#rawPageInfo");if(info)info.textContent=filtered.length?`${from+1}–${Math.min(from+rawPageSize,filtered.length)} of ${filtered.length}`:`0 of 0`;
}

function recipeLineIcon(name){
  return materialIcon(name)||ELIXIR_CATALOG_BY_NAME.get(name)?.icon||HARMONY_SPECIAL_ELIXIR_BY_NAME.get(name)?.icon||RECIPE_EXTRA_ICON_BY_NAME.get(name)||"";
}
function recipeIngredientRow(name,qty,{result=false}={}){
  const icon=recipeLineIcon(name);
  return `<li class="recipe-ingredient-row ${result?'is-result':''}">${icon?`<img src="${icon}" alt="">`:""}<span>${name}</span><strong>×${qty}</strong></li>`;
}
function applyRecipeLibraryFilter(){
  document.querySelectorAll("[data-recipe-pane]").forEach(p=>p.classList.toggle("active",p.dataset.recipePane===recipeLibraryTab));
  document.querySelectorAll("[data-recipe-tab]").forEach(b=>b.classList.toggle("active",b.dataset.recipeTab===recipeLibraryTab));
  const q=normalizeName(recipeLibrarySearch);
  if(['human','demihuman','kamasylvia','edania','immortal','harmony'].includes(q)) recipeLibraryTab='harmony';
  const matches=el=>!q||normalizeName(el.dataset.librarySearch||"").includes(q);

  // Elixirs: filter each Green/Blue pair independently; keep only its parent group title.
  document.querySelectorAll("#recipeGroups .recipe-split-card").forEach(card=>{card.hidden=!matches(card)});
  document.querySelectorAll("#recipeGroups .recipe-elixir-group").forEach(section=>{
    const cards=[...section.querySelectorAll(":scope .recipe-split-card")];
    section.hidden=cards.length>0&&cards.every(card=>card.hidden);
  });

  // Draughts: one searchable card per Draught.
  document.querySelectorAll("#draughtCatalog .draught-recipe-card").forEach(card=>{card.hidden=!matches(card)});

  // Harmony: filter cards, then hide empty Normal/Immortal sections.
  document.querySelectorAll("#harmonyCatalog .harmony-library-card").forEach(card=>{card.hidden=!matches(card)});
  document.querySelectorAll("#harmonyCatalog [data-harmony-section]").forEach(section=>{
    const cards=[...section.querySelectorAll(".harmony-library-card")];
    section.hidden=cards.length>0&&cards.every(card=>card.hidden);
  });
}
function renderElixirPairCard({name,blueName,normalIcon,blueIcon,ings}){
  return `<article class="recipe-card recipe-split-card" data-library-search="${name} ${blueName} ${ings.map(x=>x[0]).join(' ')} Blue Reagent">
    <div class="elixir-half green-half">
      <div class="split-elixir-head">${normalIcon?`<div class="recipe-icon grade-green"><img src="${normalIcon}" alt="${name}"></div>`:""}<div><span class="recipe-grade-label green-label">GREEN ELIXIR · BASE</span><h4>${name}</h4></div></div>
      <ul class="recipe-ingredient-list">${ings.map(([ing,qty])=>recipeIngredientRow(ing,qty)).join("")}</ul>
    </div>
    <div class="recipe-upgrade-arrow" aria-hidden="true">››</div>
    <div class="elixir-half blue-half">
      <div class="split-elixir-head">${blueIcon?`<div class="recipe-icon grade-blue"><img src="${blueIcon}" alt="${blueName}"></div>`:""}<div><span class="recipe-grade-label blue-label">HIGHER-GRADE · OPTIONAL</span><h4>${blueName}</h4></div></div>
      <div class="blue-upgrade-box">
        <ul class="recipe-ingredient-list upgrade-list">
          ${recipeIngredientRow(name,3)}
          ${recipeIngredientRow("Blue Reagent",1)}
        </ul>
        <div class="recipe-result-divider"></div>
        <ul class="recipe-ingredient-list result-list">${recipeIngredientRow(blueName,1,{result:true})}</ul>
      </div>
    </div>
  </article>`;
}
function renderRecipes(){
  const elixirRoot=document.querySelector("#recipeGroups");
  if(elixirRoot){
    const draughtSections=Object.entries(DATA.draughtGroups).map(([draught,elist])=>`
      <section class="group-card recipe-elixir-group" data-library-search="${draught} ${elist.join(' ')} ${elist.map(x=>DATA.blueNames[x]||'').join(' ')} ${elist.flatMap(x=>(DATA.recipes[x]||[]).map(r=>r[0])).join(' ')}">
        <div class="group-title">${draught}</div>
        <div class="recipe-grid recipe-split-grid">${elist.map(name=>renderElixirPairCard({
          name,
          blueName:DATA.blueNames[name],
          normalIcon:ELIXIR_CATALOG_BY_NAME.get(name)?.icon||"",
          blueIcon:ELIXIR_CATALOG_BY_NAME.get(DATA.blueNames[name])?.icon||"",
          ings:DATA.recipes[name]||[]
        })).join("")}</div>
      </section>`).join("");

    const specialSearch=HARMONY_SPECIAL_ELIXIRS.flatMap(x=>[x.name,x.blueName,...x.recipe.map(r=>r[0])]).join(' ');
    const harmonySpecialSection=`
      <section class="group-card recipe-elixir-group harmony-special-elixir-section" data-library-search="Harmony Special ${specialSearch}">
        <div class="group-title harmony-special-elixir-title"><span>HARMONY SPECIAL</span><small>Elixirs used to upgrade Harmony Draught variants</small></div>
        <div class="recipe-grid recipe-split-grid harmony-special-elixir-grid">${HARMONY_SPECIAL_ELIXIRS.map(item=>renderElixirPairCard({
          name:item.name,
          blueName:item.blueName,
          normalIcon:item.icon,
          blueIcon:item.blueIcon,
          ings:item.recipe
        })).join("")}</div>
      </section>`;
    elixirRoot.innerHTML=draughtSections+harmonySpecialSection;
  }

  const draughtRoot=document.querySelector("#draughtCatalog");
  if(draughtRoot)draughtRoot.innerHTML=DRAUGHT_META.map(meta=>{
    const elist=DATA.draughtGroups[meta.name]||[];
    const blueList=elist.map(name=>DATA.blueNames[name]);
    return `<article class="catalog-card draught-recipe-card" data-library-search="${meta.name} ${elist.join(' ')} ${blueList.join(' ')} Spellbound Catalyst">
      <div class="draught-card-head">
        <div class="catalog-potion"><img src="${meta.image}" alt="${meta.name}"></div>
        <div><span class="catalog-kicker">DRAUGHT</span><h4>${meta.name}</h4><p>Simple Alchemy → 10 Draught</p></div>
      </div>
      <div class="draught-recipe-split">
        <div class="draught-recipe-half normal-recipe-half">
          <div class="draught-grade-title"><span class="normal-dot"></span>NORMAL · BASE RECIPE</div>
          <ul class="recipe-ingredient-list">${elist.map(name=>recipeIngredientRow(name,30)).join("")}${recipeIngredientRow("Spellbound Catalyst",10)}</ul>
        </div>
        <div class="draught-recipe-half blue-recipe-half">
          <div class="draught-grade-title blue-title"><span class="blue-dot"></span>HIGHER-GRADE · OPTIONAL</div>
          <ul class="recipe-ingredient-list">${elist.map(name=>recipeIngredientRow(DATA.blueNames[name],10)).join("")}${recipeIngredientRow("Spellbound Catalyst",10)}</ul>
        </div>
      </div>
      <div class="draught-substitution-note">1 higher-grade Elixir = 3 normal Elixirs</div>
    </article>`;
  }).join("");

  const harmonyRoot=document.querySelector("#harmonyCatalog");
  if(harmonyRoot){
    const renderHarmonyCard=item=>{
      const recipeMeta=HARMONY_RECIPE_BOOK[item.id]||{subtitle:`${item.region} variant`,recipe:[]};
      return `<article class="catalog-card harmony-library-card ${item.mode==='IMMORTAL'?'is-immortal':''}" data-library-search="${item.name} ${item.region} ${item.mode} ${recipeMeta.recipe.map(x=>x[0]).join(' ')}">
        <div class="catalog-potion"><img src="${item.image}" alt="${item.name}"/></div>
        <div class="harmony-card-copy"><span class="catalog-kicker">HARMONY SPECIAL</span><h4>${item.name}</h4>
          <p>${recipeMeta.subtitle} · <span class="${item.mode==='IMMORTAL'?'immortal-tag':'normal-tag'}">${item.mode}</span></p>
          <ul class="harmony-recipe-list">${recipeMeta.recipe.map(([ing,qty])=>recipeIngredientRow(ing,qty)).join("")}</ul>
          <button class="ghost-btn mini-btn" type="button" data-select-harmony="${item.id}">Select on Dashboard</button>
        </div>
      </article>`;
    };
    const normal=HARMONY_SPECIALS.filter(item=>item.mode==='NORMAL');
    const immortal=HARMONY_SPECIALS.filter(item=>item.mode==='IMMORTAL');
    harmonyRoot.innerHTML=`
      <section class="harmony-recipe-section normal-section" data-harmony-section="normal">
        <div class="harmony-section-title normal-section-title"><span></span><strong>NORMAL</strong><span></span></div>
        <div class="harmony-row-grid">${normal.map(renderHarmonyCard).join("")}</div>
      </section>
      <section class="harmony-recipe-section immortal-section" data-harmony-section="immortal">
        <div class="harmony-section-title immortal-section-title"><span></span><strong>IMMORTAL</strong><span></span></div>
        <div class="harmony-row-grid">${immortal.map(renderHarmonyCard).join("")}</div>
      </section>`;
  }
  document.querySelectorAll("[data-select-harmony]").forEach(btn=>btn.onclick=()=>{
    state.harmonySpecial=btn.dataset.selectHarmony;saveState();renderDashboard(compute());activateView("dashboard");
  });
  applyRecipeLibraryFilter();
  initRecipeKnowledgeBase();
}

let kbSelectedItem = "Elixir of Will";
const KB_BLUE_TO_BASE = new Map(Object.entries(DATA.blueNames||{}).map(([base,blue])=>[blue,base]));
const KB_SPECIAL_BLUE_TO_BASE = new Map(HARMONY_SPECIAL_ELIXIRS.map(x=>[x.blueName,x.name]));

function kbStock(name){
  if(state.elixirs?.[name])return n(state.elixirs[name].greenStock);
  const base=KB_BLUE_TO_BASE.get(name);
  if(base&&state.elixirs?.[base])return n(state.elixirs[base].blueStock);
  const specialBase=KB_SPECIAL_BLUE_TO_BASE.get(name);
  if(specialBase&&state.elixirs?.[specialBase])return n(state.elixirs[specialBase].blueStock);
  if(state.raw?.[name])return n(state.raw[name].have);
  if(Object.prototype.hasOwnProperty.call(state.draughtStock||{},name))return n(state.draughtStock[name]);
  return 0;
}
function kbIcon(name){return recipeLineIcon(name)||materialIcon(name)||""}
function kbInfo(name){
  const blue=DATA.blueNames?.[name];
  if(DATA.recipes?.[name])return {name,type:"Elixir",grade:"Base",recipe:DATA.recipes[name],upgrade:blue||null,base:null};
  const base=KB_BLUE_TO_BASE.get(name);
  if(base)return {name,type:"Elixir",grade:"Higher Grade",recipe:[[base,3],["Blue Reagent",1]],upgrade:null,base};
  const sp=HARMONY_SPECIAL_ELIXIR_BY_NAME.get(name);
  if(sp){
    const isBlue=KB_SPECIAL_BLUE_TO_BASE.has(name);
    const baseName=isBlue?KB_SPECIAL_BLUE_TO_BASE.get(name):name;
    const source=HARMONY_SPECIAL_ELIXIRS.find(x=>x.name===baseName);
    return {name,type:"Harmony Elixir",grade:isBlue?"Higher Grade":"Base",recipe:isBlue?[[baseName,3],["Blue Reagent",1]]:(source?.recipe||[]),upgrade:isBlue?null:source?.blueName,base:isBlue?baseName:null};
  }
  const dm=DRAUGHT_META_BY_NAME.get(name);
  if(dm){const elist=DATA.draughtGroups[name]||[];return {name,type:"Draught",grade:"Crafted",recipe:[...elist.map(x=>[x,30]),["Spellbound Catalyst",10]],upgrade:null,base:null};}
  const hs=HARMONY_SPECIALS.find(x=>x.name===name);
  if(hs){const meta=HARMONY_RECIPE_BOOK[hs.id]||{recipe:[]};return {name,type:"Harmony",grade:hs.mode,recipe:meta.recipe||[],upgrade:null,base:null,region:hs.region};}
  return {name,type:storageGroupForRaw(name)==="Alchemy Intermediates"?"Alchemy Intermediate":"Material",grade:"Ingredient",recipe:[],upgrade:null,base:null};
}
function kbUsedIn(name){
  const out=[];
  const add=x=>{if(x&&!out.includes(x))out.push(x)};
  for(const [elixir,recipe] of Object.entries(DATA.recipes||{}))if(recipe.some(([ing])=>ing===name))add(elixir);
  for(const [draught,elist] of Object.entries(DATA.draughtGroups||{}))if(elist.includes(name)||elist.some(base=>DATA.blueNames?.[base]===name))add(draught);
  for(const item of HARMONY_SPECIAL_ELIXIRS){
    if(item.recipe.some(([ing])=>ing===name))add(item.name);
    if(item.name===name)add(item.blueName);
  }
  for(const hs of HARMONY_SPECIALS){const rec=HARMONY_RECIPE_BOOK[hs.id]?.recipe||[];if(rec.some(([ing])=>ing===name))add(hs.name)}
  const base=KB_BLUE_TO_BASE.get(name)||KB_SPECIAL_BLUE_TO_BASE.get(name);if(base)add(base);
  if(DATA.blueNames?.[name])add(DATA.blueNames[name]);
  return out.slice(0,8);
}
function kbRender(name){
  const root=document.querySelector('#kbDetail');if(!root)return;
  const info=kbInfo(name);kbSelectedItem=name;
  const icon=kbIcon(name);const stock=kbStock(name);const used=kbUsedIn(name);
  const chainBase=info.base||name;const chainUpgrade=info.upgrade||(info.base?name:null);
  const canChain=Boolean(info.upgrade||info.base);
  root.innerHTML=`
    <div class="kb-kicker">KNOWLEDGE NODE</div>
    <div class="kb-hero">
      <div class="kb-hero-icon">${icon?`<img src="${icon}" alt="${name}">`:''}</div>
      <div><h3>${name}</h3><div class="kb-badges"><span class="kb-badge">${info.type}</span><span class="kb-badge grade">${info.grade}</span>${info.region?`<span class="kb-badge">${info.region}</span>`:''}</div></div>
    </div>
    <div class="kb-stats">
      <div class="kb-stat"><span>IN STORAGE</span><strong class="${stock>0?'good':''}">${money(stock)}</strong></div>
      <div class="kb-stat"><span>USED IN</span><strong>${used.length}</strong></div>
    </div>
    ${canChain?`<div class="kb-section"><div class="kb-section-title">UPGRADE CHAIN</div><div class="kb-chain">
      <div class="kb-chain-node" data-kb-open="${chainBase}">${kbIcon(chainBase)?`<img src="${kbIcon(chainBase)}" alt="">`:''}<strong>${chainBase}</strong><small>Base</small></div>
      <div class="kb-chain-arrow">›</div>
      <div class="kb-chain-node" data-kb-open="${chainUpgrade}">${kbIcon(chainUpgrade)?`<img src="${kbIcon(chainUpgrade)}" alt="">`:''}<strong>${chainUpgrade}</strong><small>Higher Grade</small></div>
    </div></div>`:''}
    <div class="kb-section"><div class="kb-section-title">CRAFTING INGREDIENTS</div>
      ${info.recipe.length?`<div class="kb-ing-grid">${info.recipe.map(([ing,qty])=>`<div class="kb-ing kb-clickable" data-kb-open="${ing}">${kbIcon(ing)?`<img src="${kbIcon(ing)}" alt="">`:''}<span>${ing}</span><strong>×${qty}</strong></div>`).join('')}</div>`:`<div class="kb-note">No direct recipe is stored for this material node. Use the links below to see where it is consumed.</div>`}
    </div>
    <div class="kb-section"><div class="kb-section-title">USED IN</div><div class="kb-used-list">${used.length?used.map(x=>`<button class="kb-used-chip" data-kb-open="${x}" type="button">${x}</button>`).join(''):'<span class="kb-note">No linked recipe found.</span>'}</div></div>
    <div class="kb-actions"><button class="kb-action primary" data-kb-action="planner" type="button">Use in Planner</button><button class="kb-action" data-kb-action="storage" type="button">Open Storage</button><button class="kb-action" type="button">☆ Favorite</button><button class="kb-action" type="button">✎ Note</button></div>
    <div class="kb-note">DEMO: Knowledge panel is generated from the app's existing recipe/storage data. Favorite and Note are visual placeholders only.</div>`;
  root.querySelectorAll('[data-kb-open]').forEach(el=>el.onclick=()=>kbRender(el.dataset.kbOpen));
  root.querySelector('[data-kb-action="planner"]')?.addEventListener('click',()=>activateView('elixirs'));
  root.querySelector('[data-kb-action="storage"]')?.addEventListener('click',()=>activateView('raw'));
  document.querySelectorAll('.kb-selected').forEach(x=>x.classList.remove('kb-selected'));
  document.querySelectorAll('[data-kb-item]').forEach(x=>{if(x.dataset.kbItem===name)x.classList.add('kb-selected')});
}
function kbWireLibraryItems(){
  document.querySelectorAll('#recipeGroups .elixir-half').forEach(half=>{const name=half.querySelector('h4')?.textContent?.trim();if(!name)return;half.dataset.kbItem=name;half.classList.add('kb-clickable');half.onclick=e=>{if(e.target.closest('.recipe-ingredient-row'))return;kbRender(name)}});
  document.querySelectorAll('#draughtCatalog .draught-recipe-card').forEach(card=>{const name=card.querySelector('h4')?.textContent?.trim();if(!name)return;card.dataset.kbItem=name;card.classList.add('kb-clickable');card.onclick=e=>{if(e.target.closest('.recipe-ingredient-row'))return;kbRender(name)}});
  document.querySelectorAll('#harmonyCatalog .harmony-library-card').forEach(card=>{const name=card.querySelector('h4')?.textContent?.trim();if(!name)return;card.dataset.kbItem=name;card.classList.add('kb-clickable');card.onclick=e=>{if(e.target.closest('button'))return;kbRender(name)}});
  document.querySelectorAll('#recipes-view .recipe-ingredient-row').forEach(row=>{const name=row.querySelector('span')?.textContent?.trim();if(!name)return;row.dataset.kbItem=name;row.classList.add('kb-clickable');row.onclick=e=>{e.stopPropagation();kbRender(name)}});
}
function initRecipeKnowledgeBase(){
  kbWireLibraryItems();
  if(document.querySelector('#kbDetail'))kbRender(kbSelectedItem);
  document.querySelectorAll('[data-kb-jump]').forEach(btn=>btn.onclick=()=>{recipeLibraryTab=btn.dataset.kbJump;applyRecipeLibraryFilter();document.querySelectorAll('[data-kb-jump]').forEach(x=>x.classList.toggle('active',x===btn))});
  const side=document.querySelector('#kbSideSearch');if(side&&!side.dataset.bound){side.dataset.bound='1';side.oninput=e=>{recipeLibrarySearch=e.target.value;const main=document.querySelector('#recipeSearch');if(main)main.value=e.target.value;applyRecipeLibraryFilter()}};
  document.querySelectorAll('[data-kb-query]').forEach(btn=>btn.onclick=()=>{recipeLibrarySearch=btn.dataset.kbQuery;recipeLibraryTab='harmony';const a=document.querySelector('#recipeSearch'),b=document.querySelector('#kbSideSearch');if(a)a.value=recipeLibrarySearch;if(b)b.value=recipeLibrarySearch;applyRecipeLibraryFilter()});
  document.querySelectorAll('[data-kb-filter]').forEach(btn=>btn.onclick=()=>{
    const kind=btn.dataset.kbFilter;
    if(kind==='clear'){recipeLibrarySearch='';}
    else if(kind==='upgrade'){recipeLibraryTab='elixirs';recipeLibrarySearch='Blue Reagent';}
    else if(kind==='used'){recipeLibrarySearch='Draught';}
    else if(kind==='stock'){
      const stocked=[...document.querySelectorAll('[data-kb-item]')].map(x=>x.dataset.kbItem).find(nm=>kbStock(nm)>0)||'';recipeLibrarySearch=stocked;
    }
    const a=document.querySelector('#recipeSearch'),b=document.querySelector('#kbSideSearch');if(a)a.value=recipeLibrarySearch;if(b)b.value=recipeLibrarySearch;applyRecipeLibraryFilter();
  });
}

function renderProfit(c){
  const price=n(state.harmonyPrice);
  const qty=Math.max(0,n(state.sellQty));
  const tax=Math.max(0,Math.min(100,n(state.tax)));
  const gross=price*qty;
  const net=gross*(1-tax/100);

  // Scale crafting cost to sale quantity relative to current Harmony output.
  const unitCost=c.harmonyOutput?c.totalCost/c.harmonyOutput:0;
  const craftCost=unitCost*qty;
  const expected=net-craftCost;
  const profitPer=qty?expected/qty:0;
  const margin=net?expected/net*100:0;

  document.querySelector("#harmonyPriceInput").value=state.harmonyPrice;
  document.querySelector("#profitTaxInput").value=state.tax;
  document.querySelector("#sellQtyInput").value=state.sellQty;

  document.querySelector("#profitGross").textContent=fmt(gross);
  document.querySelector("#profitNet").textContent=fmt(net);
  document.querySelector("#profitCost").textContent=fmt(craftCost);
  document.querySelector("#profitExpected").textContent=fmt(expected);
  document.querySelector("#profitPer").textContent=fmt(profitPer);
  document.querySelector("#profitMargin").textContent=`${margin.toFixed(1)}%`;

  const expectedCard=document.querySelector("#profitExpected").closest(".profit-card");
  expectedCard.classList.toggle("negative",expected<0);

  const denom=Math.max(net,craftCost,1);
  const costPct=Math.min(100,craftCost/denom*100);
  const gainPct=expected>0?Math.min(100,expected/denom*100):0;
  document.querySelector("#profitCostBar").style.width=`${costPct}%`;
  document.querySelector("#profitGainBar").style.width=`${gainPct}%`;

  document.querySelector("#profitBreakdown").innerHTML=[
    ["Sale quantity",fmt(qty),""],
    ["Gross revenue",money(gross),""],
    [`Tax (${tax.toFixed(1)}%)`,money(gross-net),"bad"],
    ["Revenue after tax",money(net),""],
    ["Estimated craft cost",money(craftCost),"bad"],
    ["Expected profit",money(expected),expected>=0?"total":"bad"],
  ].map(r=>`<div class="summary-row ${r[2]}"><span>${r[0]}</span><strong>${r[1]}</strong></div>`).join("");
}

function renderAll(){
  const c=compute();
  renderDashboard(c);renderElixirs(c);renderRaw(c);renderProfit(c);renderRecipes();renderOcrMatches();
}
document.querySelector("#targetInput").onchange=e=>{state.target=Math.max(0,n(e.target.value));saveState();renderAll()};
document.querySelector("#avgOutputInput").onchange=e=>{state.avgOutput=Math.max(.1,n(e.target.value));saveState();renderAll()};
document.querySelector("#taxInput").onchange=e=>{state.tax=Math.max(0,n(e.target.value));saveState();renderAll()};
document.querySelector("#bluePriceInput").onchange=e=>{state.bluePrice=Math.max(0,n(e.target.value));saveState();renderAll()};
const dashboardHarmonyPriceInput=document.querySelector("#dashboardHarmonyPriceInput");
if(dashboardHarmonyPriceInput)dashboardHarmonyPriceInput.onchange=e=>{state.harmonyPrice=Math.max(0,n(e.target.value));saveState();renderAll()};
document.querySelector("#resetElixirs").onclick=()=>{state.elixirs=clone(defaults.elixirs);saveState();renderAll()};
document.querySelector("#resetRaw").onclick=()=>{
  state.raw=clone(defaults.raw);
  state.bluePrice=defaults.bluePrice;
  state.draughtStock=clone(defaults.draughtStock);
  state.draughtPrices=clone(defaults.draughtPrices);
  state.elixirPrices=clone(defaults.elixirPrices);
  for(const name of allElixirs){
    const previous=state.elixirs[name]||{};
    state.elixirs[name]={greenStock:0,blueStock:0,blueUpgrade:n(previous.blueUpgrade)};
  }
  saveState();renderAll();
};

document.querySelector("#rawSearch").oninput=e=>{rawSearch=e.target.value;rawPage=1;renderRaw(compute())};
document.querySelectorAll("#rawFilters .filter-btn").forEach(btn=>btn.onclick=()=>{
  rawFilter=btn.dataset.filter;rawPage=1;
  document.querySelectorAll("#rawFilters .filter-btn").forEach(x=>x.classList.remove("active"));
  btn.classList.add("active");
  renderRaw(compute());
});

document.querySelector("#harmonyPriceInput").onchange=e=>{state.harmonyPrice=Math.max(0,n(e.target.value));saveState();renderAll()};
document.querySelector("#profitTaxInput").onchange=e=>{state.tax=Math.max(0,Math.min(100,n(e.target.value)));saveState();renderAll()};
document.querySelector("#sellQtyInput").onchange=e=>{state.sellQty=Math.max(0,n(e.target.value));saveState();renderAll()};
function activateView(viewName){
  const view=document.querySelector(`#${viewName}-view`);if(!view)return;
  document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x.dataset.view===viewName));
  document.querySelectorAll(".view").forEach(x=>x.classList.remove("active"));
  view.classList.add("active");
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll(".tab").forEach(btn=>btn.onclick=()=>activateView(btn.dataset.view));
document.querySelectorAll("[data-open-view]").forEach(btn=>btn.onclick=()=>activateView(btn.dataset.openView));
document.querySelectorAll("[data-harmony-special]").forEach(btn=>btn.onclick=()=>{
  state.harmonySpecial=btn.dataset.harmonySpecial;saveState();renderDashboard(compute());
});
const startProductionBtn=document.querySelector("#startProductionBtn");
if(startProductionBtn)startProductionBtn.onclick=()=>activateView("elixirs");
document.querySelectorAll("[data-recipe-tab]").forEach(btn=>btn.onclick=()=>{
  recipeLibraryTab=btn.dataset.recipeTab;applyRecipeLibraryFilter();
});
const recipeSearch=document.querySelector("#recipeSearch");
if(recipeSearch)recipeSearch.oninput=e=>{recipeLibrarySearch=e.target.value;applyRecipeLibraryFilter()};

const ocrImageInput=document.querySelector("#ocrImageInput");
const ocrPreview=document.querySelector("#ocrPreview");
if(ocrImageInput){
  ocrImageInput.onchange=async e=>{
    const file=e.target.files?.[0];
    currentStorageImageFile=file||null;
    gridCropLocked=false;
    if(file){
      updateSelectedImagePreview(file);
      await autoAcceptUploadedGrid(file);
    }
  };
}
const runOcrBtn=document.querySelector("#runOcrBtn");
if(runOcrBtn)runOcrBtn.onclick=async()=>{
  const file=currentStorageImageFile||document.querySelector("#ocrImageInput")?.files?.[0];
  await runOcrFromImage(file);
};
const parseOcrBtn=document.querySelector("#parseOcrBtn");
if(parseOcrBtn)parseOcrBtn.onclick=()=>parseOcrText(document.querySelector("#ocrText")?.value||"");
const applyOcrBtn=document.querySelector("#applyOcrBtn");
if(applyOcrBtn)applyOcrBtn.onclick=()=>applyOcrMatches();
const clearOcrBtn=document.querySelector("#clearOcrBtn");
if(clearOcrBtn)clearOcrBtn.onclick=()=>clearOcr();


[["#cropMoveLeftBtn","left"],["#cropMoveRightBtn","right"],["#cropMoveUpBtn","up"],["#cropMoveDownBtn","down"],["#cropNarrowerBtn","narrower"],["#cropWiderBtn","wider"],["#cropShorterBtn","shorter"],["#cropTallerBtn","taller"],["#cropInsetBtn","inset"],["#cropOutsetBtn","outset"]].forEach(([selector,mode])=>{
  const btn=document.querySelector(selector);
  if(btn)btn.onclick=()=>adjustCropSelection(mode);
});
document.addEventListener("keydown",event=>{
  if(!cropSelection) return;
  if(["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName)) return;
  if(event.shiftKey||event.altKey||event.ctrlKey||event.metaKey) return;
  let mode=null;
  if(event.key==="ArrowLeft") mode="left";
  else if(event.key==="ArrowRight") mode="right";
  else if(event.key==="ArrowUp") mode="up";
  else if(event.key==="ArrowDown") mode="down";
  else if(event.key==="[") mode="inset";
  else if(event.key==="]") mode="outset";
  if(mode){ event.preventDefault(); adjustCropSelection(mode); }
});
const reselectGridBtn=document.querySelector("#reselectGridBtn");
if(reselectGridBtn)reselectGridBtn.onclick=()=>reselectGrid();

const captureScreenBtn=document.querySelector("#captureScreenBtn");
if(captureScreenBtn)captureScreenBtn.onclick=()=>openScreenCapture();
const tooltipScreenshotInput=document.querySelector("#tooltipScreenshotInput");
if(tooltipScreenshotInput)tooltipScreenshotInput.onchange=e=>processTooltipScreenshotFiles(e.target.files);
const freezeScreenBtn=document.querySelector("#freezeScreenBtn");
if(freezeScreenBtn)freezeScreenBtn.onclick=()=>freezeScreenFrame();
const useCropBtn=document.querySelector("#useCropBtn");
if(useCropBtn)useCropBtn.onclick=()=>quickScanSelection();
const retakeScreenBtn=document.querySelector("#retakeScreenBtn");
if(retakeScreenBtn)retakeScreenBtn.onclick=()=>openScreenCapture();

const jumpToGridBtn=document.querySelector("#jumpToGridBtn");
if(jumpToGridBtn)jumpToGridBtn.onclick=()=>{
  const panel=document.querySelector("#scanner-view .ocr-panel");
  const target=document.querySelector("#lockedGridBox");
  const status=document.querySelector("#ocrStatus");
  if(!panel||!target||target.hidden){
    if(status){
      status.className="ocr-status warn";
      status.textContent="Capture or select a Storage image first. After the grid is locked, Jump to Grid will take you directly to Grid Scale Tuning.";
    }
    return;
  }
  const panelRect=panel.getBoundingClientRect();
  const targetRect=target.getBoundingClientRect();
  const stickyOffset=88;
  const nextTop=panel.scrollTop+(targetRect.top-panelRect.top)-stickyOffset;
  panel.scrollTo({top:Math.max(0,nextTop),behavior:"smooth"});
};

// v19: keep wheel scrolling owned by the entire LEFT scanner panel.
const scannerLeftPanel=document.querySelector("#scanner-view .ocr-panel");
if(scannerLeftPanel){
  scannerLeftPanel.addEventListener("wheel",event=>{
    if(Math.abs(event.deltaY)<1)return;
    const before=scannerLeftPanel.scrollTop;
    scannerLeftPanel.scrollTop+=event.deltaY;
    if(scannerLeftPanel.scrollTop!==before)event.preventDefault();
  },{passive:false});
}

const scanCellQtyBtn=document.querySelector("#scanCellQtyBtn");
if(scanCellQtyBtn)scanCellQtyBtn.onclick=()=>scanQuantitiesPerCell();
const scanCellQtyBtnLibrary=document.querySelector("#scanCellQtyBtnLibrary");
if(scanCellQtyBtnLibrary)scanCellQtyBtnLibrary.onclick=()=>scanQuantitiesPerCell();

const gridScaleSlider=document.querySelector('#gridScaleSlider');
const gridScaleDownBtn=document.querySelector('#gridScaleDownBtn');
const gridScaleUpBtn=document.querySelector('#gridScaleUpBtn');
const gridScaleResetBtn=document.querySelector('#gridScaleResetBtn');
if(gridScaleSlider){
  gridScaleSlider.addEventListener('input',()=>setGridScalePct(gridScaleSlider.value));
  gridScaleSlider.addEventListener('change',()=>setGridScalePct(gridScaleSlider.value));
}
if(gridScaleDownBtn)gridScaleDownBtn.onclick=()=>setGridScalePct(gridScalePct-0.5);
if(gridScaleUpBtn)gridScaleUpBtn.onclick=()=>setGridScalePct(gridScalePct+0.5);
if(gridScaleResetBtn)gridScaleResetBtn.onclick=()=>setGridScalePct(100);
updateGridScaleUi();
const clearAdaptiveBtn=document.querySelector("#clearAdaptiveBtn");
if(clearAdaptiveBtn)clearAdaptiveBtn.onclick=()=>{
  clearAdaptiveIconSamples();
  updateScreenshotLearningUi("User-added screenshot samples cleared. 50 pretrained references kept.");
  const status=document.querySelector("#ocrStatus");
  if(status){status.className="ocr-status ok";status.textContent="User-added screenshot memory cleared. Pretrained 50/50 references are kept."}
};
const clearScreenshotQueueBtn=document.querySelector("#clearScreenshotQueueBtn");
if(clearScreenshotQueueBtn)clearScreenshotQueueBtn.onclick=()=>clearScreenshotLearningQueue();
const resetGridCalBtn=document.querySelector("#resetGridCalBtn");
if(resetGridCalBtn)resetGridCalBtn.onclick=()=>{
  const defs={gridInsetLeft:0,gridInsetRight:0,gridInsetTop:0,gridInsetBottom:0,iconCropTop:4,iconCropBottom:28};
  for(const [id,val] of Object.entries(defs)){const el=document.querySelector(`#${id}`);if(el)el.value=val}
  previewIconGrid();
};
document.querySelectorAll(".grid-cal-input").forEach(el=>el.onchange=()=>{
  if(gridCropLocked)previewIconGrid();
});
for(const id of ["#iconGridCols","#iconGridRows"]){
  const el=document.querySelector(id);
  if(el)el.onchange=async()=>{
    drawCropEditor();
    if(gridCropLocked&&currentStorageImageFile){
      await renderLockedGridPreview(currentStorageImageFile);
      await previewIconGrid();
    }
  };
}

const previewGridBtn=document.querySelector("#previewGridBtn");
if(previewGridBtn)previewGridBtn.onclick=()=>previewIconGrid();
const previewGridBtnLibrary=document.querySelector("#previewGridBtnLibrary");
if(previewGridBtnLibrary)previewGridBtnLibrary.onclick=()=>previewIconGrid();

const recognizeIconsBtn=document.querySelector("#recognizeIconsBtn");
if(recognizeIconsBtn)recognizeIconsBtn.onclick=()=>recognizeStorageIcons();
const recognizeIconsBtnLibrary=document.querySelector("#recognizeIconsBtnLibrary");
if(recognizeIconsBtnLibrary)recognizeIconsBtnLibrary.onclick=()=>recognizeStorageIcons();

const librarySearch=document.querySelector("#librarySearch");
if(librarySearch)librarySearch.oninput=()=>renderMaterialLibrary();
document.querySelectorAll("[data-scan-scope]").forEach(btn=>btn.onclick=()=>setScanLibraryScope(btn.dataset.scanScope));

const learningStatusSearchEl=document.querySelector("#learningStatusSearch");
if(learningStatusSearchEl)learningStatusSearchEl.oninput=e=>{
  learningStatusSearch=e.target.value||"";
  renderLearningStatus();
};
document.querySelectorAll("[data-learning-filter]").forEach(btn=>btn.onclick=()=>{
  learningStatusFilter=btn.dataset.learningFilter||"all";
  document.querySelectorAll("[data-learning-filter]").forEach(x=>x.classList.toggle("active",x===btn));
  renderLearningStatus();
});


iconRefLibrary=[];
updateBuiltinLibraryStatus("Preparing runtime references...");
renderMaterialLibrary();
ensureRuntimeIconLibrary()
  .then(()=>{
    renderMaterialLibrary();
    renderLearningStatus();
    updateScreenshotLearningUi(`${pretrainedMaterialCount()}/${rawNames.length} pretrained references ready.`);
  })
  .catch(err=>{
    console.warn("icon library init",err);
    renderLearningStatus();
  });
updateScreenshotLearningUi();
renderLearningStatus();
renderReferenceRebuildPreview();

renderAll();

/* ===== v20.0 Precision Grid Rebuild overrides ===== */
function updateGridLockStateBadge(forceLocked=null){
  const el=document.querySelector('#gridLockStateBadge');
  if(!el)return;
  const locked=forceLocked===null?!!(gridCropLocked&&gridSnapMeta):!!forceLocked;
  const manual=!!(gridSnapMeta?.manualEdited || gridManualLines?.x || gridManualLines?.y || gridScaleXPct!==100 || gridScaleYPct!==100 || gridOffsetXPct!==0 || gridOffsetYPct!==0);
  el.className=`grid-lock-state ${locked?'locked':'unlocked'}${manual?' manual':''}`;
  if(!locked){el.textContent='GRID UNLOCKED';return}
  el.textContent=manual?'🔒 GRID LOCKED · ADJUSTMENTS SAVED':'🔒 GRID LOCKED';
}
function clampPrecisionPct(v,min,max,step=.1){
  const n=Number(v); const x=Number.isFinite(n)?n:0;
  return Math.max(min,Math.min(max,Math.round(x/step)*step));
}
function precisionAxisState(axis){
  return axis==='x'
    ? {scale:gridScaleXPct,offset:gridOffsetXPct,manual:gridManualLines.x}
    : {scale:gridScaleYPct,offset:gridOffsetYPct,manual:gridManualLines.y};
}
function normalizeMonotonicLines(lines,minGap=.006){
  if(!Array.isArray(lines)||lines.length<2)return lines;
  const out=lines.map(v=>Math.max(0,Math.min(1,Number(v)||0)));
  for(let i=1;i<out.length;i++)out[i]=Math.max(out[i],out[i-1]+minGap);
  for(let i=out.length-2;i>=0;i--)out[i]=Math.min(out[i],out[i+1]-minGap);
  for(let i=0;i<out.length;i++)out[i]=Math.max(0,Math.min(1,out[i]));
  return out;
}
function effectiveGridLines(axis,baseLines){
  if(!Array.isArray(baseLines)||baseLines.length<2)return baseLines;
  const st=precisionAxisState(axis);
  if(Array.isArray(st.manual)&&st.manual.length===baseLines.length)return normalizeMonotonicLines([...st.manual]);
  const factor=st.scale/100;
  const offset=st.offset/100;
  const out=baseLines.map(v=>0.5+(v-0.5)*factor+offset);
  return normalizeMonotonicLines(out);
}
function resetGridManualLines(){
  gridManualLines={x:null,y:null};
  if(gridSnapMeta){gridSnapMeta.manualEdited=false;gridSnapMeta.precisionStrengths=null;}
}
function resetGridScalePct(){
  gridScalePct=100;
  gridScaleXPct=100;gridScaleYPct=100;gridOffsetXPct=0;gridOffsetYPct=0;
  resetGridManualLines();
  updateGridScaleUi();
  updateGridLockStateBadge();
}
function updateGridScaleUi(){
  const map=[
    ['#gridScaleXSlider',gridScaleXPct],['#gridScaleYSlider',gridScaleYPct],
    ['#gridOffsetXSlider',gridOffsetXPct],['#gridOffsetYSlider',gridOffsetYPct]
  ];
  for(const [sel,val] of map){const el=document.querySelector(sel);if(el)el.value=String(val)}
  const sx=document.querySelector('#gridScaleXValue'),sy=document.querySelector('#gridScaleYValue');
  const ox=document.querySelector('#gridOffsetXValue'),oy=document.querySelector('#gridOffsetYValue');
  if(sx)sx.textContent=`${gridScaleXPct.toFixed(2).replace(/\.00$/,'').replace(/0$/,'')}%`;
  if(sy)sy.textContent=`${gridScaleYPct.toFixed(2).replace(/\.00$/,'').replace(/0$/,'')}%`;
  if(ox)ox.textContent=`${gridOffsetXPct>=0?'+':''}${gridOffsetXPct.toFixed(1)}%`;
  if(oy)oy.textContent=`${gridOffsetYPct>=0?'+':''}${gridOffsetYPct.toFixed(1)}%`;
  const s=document.querySelector('#gridTuneSummary');
  if(s)s.textContent=`X ${gridScaleXPct.toFixed(1)}% · Y ${gridScaleYPct.toFixed(1)}% · Δ ${gridOffsetXPct.toFixed(1)}/${gridOffsetYPct.toFixed(1)}%${gridManualLines.x||gridManualLines.y?' · LINES EDITED':''}`;
  updateGridLockStateBadge();
  const edit=document.querySelector('#gridLineEditBtn');
  if(edit){edit.textContent=gridLineEditEnabled?'✥ Line Edit ON':'✥ Line Edit OFF';edit.classList.toggle('active',gridLineEditEnabled)}
}
async function rerenderPrecisionGrid(){
  updateGridScaleUi();
  if(currentStorageImageFile&&gridSnapMeta)await renderLockedGridPreview(currentStorageImageFile);
}
async function setPrecisionTune(kind,value){
  resetGridManualLines();
  if(kind==='sx')gridScaleXPct=clampPrecisionPct(value,92,108,.25);
  if(kind==='sy')gridScaleYPct=clampPrecisionPct(value,92,108,.25);
  if(kind==='ox')gridOffsetXPct=clampPrecisionPct(value,-8,8,.1);
  if(kind==='oy')gridOffsetYPct=clampPrecisionPct(value,-8,8,.1);
  await rerenderPrecisionGrid();
}
function precisionLineStrength(axis,index){
  const ps=gridSnapMeta?.precisionStrengths?.[axis];
  if(Array.isArray(ps)&&Number.isFinite(ps[index]))return ps[index];
  const ref=axis==='x'?gridSnapMeta?.geometry?.xRefine:gridSnapMeta?.geometry?.yRefine;
  return Number(ref?.strengths?.[index]||0);
}
function precisionLineColor(axis,index){
  if(gridSnapMeta?.manualEdited)return 'rgba(84,196,242,.96)';
  const s=precisionLineStrength(axis,index);
  if(s>=.72)return 'rgba(134,213,108,.96)';
  if(s>=.36)return 'rgba(242,207,120,.96)';
  return 'rgba(255,95,80,.95)';
}
function precisionRefineNormalizedAxis(profile,count,baseLines){
  if(!profile?.length||!Array.isArray(baseLines)||baseLines.length!==count+1)return null;
  const L=profile.length-1;
  const base=baseLines.map(v=>v*L);
  const internal=[];
  let roughStep=0;
  for(let i=1;i<base.length;i++)roughStep+=base[i]-base[i-1];
  roughStep/=count;
  for(let k=1;k<count;k++){
    const expected=base[k];
    const radius=Math.max(3,roughStep*.27);
    let bestPos=expected,bestScore=-1e9,bestStrength=0;
    for(let i=Math.max(0,Math.floor(expected-radius));i<=Math.min(L,Math.ceil(expected+radius));i++){
      const strength=localPeak(profile,i,1);
      const dist=Math.abs(i-expected)/Math.max(1,radius);
      const score=strength-dist*.22;
      if(score>bestScore){bestScore=score;bestPos=i;bestStrength=strength}
    }
    internal.push({k,pos:bestPos,strength:bestStrength});
  }
  const gaps=[];for(let i=1;i<internal.length;i++)gaps.push((internal[i].pos-internal[i-1].pos)/(internal[i].k-internal[i-1].k));
  let pitch=robustMedian(gaps)||roughStep;
  pitch=Math.max(roughStep*.72,Math.min(roughStep*1.28,pitch));
  const intercepts=internal.map(o=>o.pos-o.k*pitch);
  let start=robustMedian(intercepts);if(!Number.isFinite(start))start=base[0];
  const lines=[],strengths=[];
  for(let k=0;k<=count;k++){
    const predicted=start+k*pitch;
    const radius=Math.max(2,pitch*(k===0||k===count?.30:.15));
    let bestPos=predicted,bestScore=-1e9,bestStrength=0;
    for(let i=Math.max(0,Math.floor(predicted-radius));i<=Math.min(L,Math.ceil(predicted+radius));i++){
      const strength=localPeak(profile,i,1);
      const dist=Math.abs(i-predicted)/Math.max(1,radius);
      const score=strength-dist*(k===0||k===count?.22:.34);
      if(score>bestScore){bestScore=score;bestPos=i;bestStrength=strength}
    }
    // Outer line should respect the interior pitch; only accept a remote border if it is clearly stronger.
    if((k===0||k===count)&&Math.abs(bestPos-predicted)>.18*pitch&&bestStrength<.72)bestPos=predicted;
    lines.push(bestPos);strengths.push(bestStrength);
  }
  const minGap=pitch*.72,maxGap=pitch*1.28;
  for(let k=1;k<lines.length;k++){
    const gap=lines[k]-lines[k-1];
    if(gap<minGap)lines[k]=lines[k-1]+minGap;
    if(gap>maxGap)lines[k]=lines[k-1]+maxGap;
  }
  const norm=normalizeMonotonicLines(lines.map(v=>v/L));
  const gs=[];for(let i=1;i<norm.length;i++)gs.push(norm[i]-norm[i-1]);
  const mean=gs.reduce((a,b)=>a+b,0)/Math.max(1,gs.length);
  const cv=Math.sqrt(gs.reduce((a,b)=>a+(b-mean)*(b-mean),0)/Math.max(1,gs.length))/Math.max(.0001,mean);
  const avg=strengths.reduce((a,b)=>a+b,0)/Math.max(1,strengths.length);
  const confidence=Math.max(0,Math.min(1,Math.min(1,avg/1.0)*.72+Math.max(0,1-cv*8)*.28));
  return {lines:norm,strengths,confidence,pitch:pitch/L,cv};
}
async function precisionDetectCurrentGrid(silent=false){
  const status=document.querySelector('#ocrStatus');
  if(!currentStorageImageFile||!gridSnapMeta){if(status){status.className='ocr-status warn';status.textContent='Capture and lock a grid first.'}return}
  try{
    const canvas=await getRawStorageCanvas(currentStorageImageFile);
    const cols=Math.max(1,n(document.querySelector('#iconGridCols')?.value)||9),rows=Math.max(1,n(document.querySelector('#iconGridRows')?.value)||10);
    const profiles=buildGridEdgeProfiles(canvas);
    const bx=effectiveGridLines('x',gridSnapMeta.relativeXLines),by=effectiveGridLines('y',gridSnapMeta.relativeYLines);
    const rx=precisionRefineNormalizedAxis(profiles.vertical,cols,bx),ry=precisionRefineNormalizedAxis(profiles.horizontal,rows,by);
    if(!rx||!ry)throw new Error('Could not refine border profiles');
    gridScaleXPct=100;gridScaleYPct=100;gridOffsetXPct=0;gridOffsetYPct=0;
    gridManualLines={x:rx.lines,y:ry.lines};
    gridSnapMeta.precisionStrengths={x:rx.strengths,y:ry.strengths};
    gridSnapMeta.manualEdited=false;
    gridSnapMeta.precisionDetected=true;
    gridSnapMeta.confidence=Math.sqrt(rx.confidence*ry.confidence);
    gridCropLocked=true;
    await rerenderPrecisionGrid();
    const fit=gridFitLabel(gridSnapMeta.confidence);
    if(status&&!silent){status.className='ocr-status ok';status.textContent=`Precision Detect ready · border fit ${fit.pct}%. Drag any colored line that is still off.`}
  }catch(err){console.error(err);if(status&&!silent){status.className='ocr-status warn';status.textContent=`Precision Detect failed: ${err.message}`}}
}
function ensureGridManualFromEffective(){
  if(!gridSnapMeta)return false;
  if(!gridManualLines.x)gridManualLines.x=effectiveGridLines('x',gridSnapMeta.relativeXLines);
  if(!gridManualLines.y)gridManualLines.y=effectiveGridLines('y',gridSnapMeta.relativeYLines);
  return true;
}
function gridCanvasPointerToNorm(event,canvas){
  const r=canvas.getBoundingClientRect();
  return {x:(event.clientX-r.left)/Math.max(1,r.width),y:(event.clientY-r.top)/Math.max(1,r.height)};
}
function nearestEditableGridLine(norm,canvas){
  if(!gridSnapMeta)return null;
  const xs=effectiveGridLines('x',gridSnapMeta.relativeXLines),ys=effectiveGridLines('y',gridSnapMeta.relativeYLines);
  const r=canvas.getBoundingClientRect();
  const threshold=10;
  let best=null;
  xs.forEach((v,i)=>{const d=Math.abs(norm.x-v)*r.width;if(d<=threshold&&(!best||d<best.d))best={axis:'x',index:i,d}});
  ys.forEach((v,i)=>{const d=Math.abs(norm.y-v)*r.height;if(d<=threshold&&(!best||d<best.d))best={axis:'y',index:i,d}});
  return best;
}
function setupPrecisionGridCanvasEvents(){
  const canvas=document.querySelector('#lockedGridCanvas');if(!canvas||canvas.dataset.precisionEvents)return;
  canvas.dataset.precisionEvents='1';
  canvas.addEventListener('pointerdown',e=>{
    if(!gridLineEditEnabled||!gridSnapMeta)return;
    const norm=gridCanvasPointerToNorm(e,canvas),hit=nearestEditableGridLine(norm,canvas);if(!hit)return;
    ensureGridManualFromEffective();gridLineDrag=hit;gridSnapMeta.manualEdited=true;canvas.setPointerCapture?.(e.pointerId);e.preventDefault();
  });
  canvas.addEventListener('pointermove',e=>{
    const norm=gridCanvasPointerToNorm(e,canvas);
    if(!gridLineDrag){canvas.style.cursor=nearestEditableGridLine(norm,canvas)?'ew-resize':'crosshair';return}
    const axis=gridLineDrag.axis,idx=gridLineDrag.index,arr=axis==='x'?gridManualLines.x:gridManualLines.y;
    const value=axis==='x'?norm.x:norm.y;
    const gap=.008,lo=idx===0?0:arr[idx-1]+gap,hi=idx===arr.length-1?1:arr[idx+1]-gap;
    arr[idx]=Math.max(lo,Math.min(hi,value));
    canvas.style.cursor=axis==='x'?'ew-resize':'ns-resize';renderLockedGridPreview(currentStorageImageFile);e.preventDefault();
  });
  const finish=e=>{if(gridLineDrag){gridLineDrag=null;renderLockedGridPreview(currentStorageImageFile)}try{canvas.releasePointerCapture?.(e.pointerId)}catch{}};
  canvas.addEventListener('pointerup',finish);canvas.addEventListener('pointercancel',finish);canvas.addEventListener('pointerleave',e=>{if(!gridLineDrag)canvas.style.cursor='crosshair'});
}
function updateGridFitBadge(){
  const badge=document.querySelector('#gridFitBadge');if(!badge)return;
  if(!gridSnapMeta){badge.className='grid-fit-badge';badge.textContent='GRID FIT —';return}
  const fit=gridFitLabel(gridSnapMeta.confidence);
  badge.className=`grid-fit-badge ${fit.kind}`;
  badge.textContent=`GRID FIT ${fit.pct}%${gridSnapMeta.manualEdited?' · MANUAL':(gridSnapMeta.precisionDetected?' · PRECISION':'')}`;
}
async function renderLockedGridPreview(file){
  const box=document.querySelector('#lockedGridBox'),canvas=document.querySelector('#lockedGridCanvas'),info=document.querySelector('#lockedGridInfo'),warn=document.querySelector('#lockedGridWarning');
  if(!file||!canvas)return;
  try{
    const bitmap=await createImageBitmap(file);const maxW=820,maxH=690,scale=Math.min(1,maxW/bitmap.width,maxH/bitmap.height);
    canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
    const ctx=canvas.getContext('2d');ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
    const cols=Math.max(1,n(document.querySelector('#iconGridCols')?.value)||9),rows=Math.max(1,n(document.querySelector('#iconGridRows')?.value)||10);
    const xs=(gridSnapMeta?.noStretch&&gridSnapMeta.relativeXLines?.length===cols+1)?effectiveGridLines('x',gridSnapMeta.relativeXLines):Array.from({length:cols+1},(_,i)=>i/cols);
    const ys=(gridSnapMeta?.noStretch&&gridSnapMeta.relativeYLines?.length===rows+1)?effectiveGridLines('y',gridSnapMeta.relativeYLines):Array.from({length:rows+1},(_,i)=>i/rows);
    ctx.save();
    for(let c=0;c<xs.length;c++){
      const x=Math.round(canvas.width*xs[c])+.5;ctx.strokeStyle=precisionLineColor('x',c);ctx.lineWidth=(c===0||c===xs.length-1)?2:1.25;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,canvas.height);ctx.stroke();
    }
    for(let r=0;r<ys.length;r++){
      const y=Math.round(canvas.height*ys[r])+.5;ctx.strokeStyle=precisionLineColor('y',r);ctx.lineWidth=(r===0||r===ys.length-1)?2:1.25;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(canvas.width,y);ctx.stroke();
    }
    ctx.restore();
    if(box)box.hidden=false;
    const fit=gridSnapMeta?gridFitLabel(gridSnapMeta.confidence):null;
    if(info)info.textContent=`${cols} × ${rows} precision no-stretch · crop ${bitmap.width}×${bitmap.height}${fit?` · fit ${fit.pct}%`:''} · X ${gridScaleXPct.toFixed(1)}% · Y ${gridScaleYPct.toFixed(1)}% · offset ${gridOffsetXPct.toFixed(1)}/${gridOffsetYPct.toFixed(1)}%`;
    updateGridFitBadge();updateGridScaleUi();updateGridLockStateBadge(true);setupPrecisionGridCanvasEvents();
    if(warn){warn.className='locked-grid-warning good';warn.textContent='Precision Grid: green/yellow/red = border evidence. Drag any line directly; outer lines are editable too.'}
  }catch(err){console.warn('precision grid preview',err)}
}

// Precision controls are intentionally independent from the legacy uniform Grid Scale UI.
(function initPrecisionGridControls(){
  const bindings=[['#gridScaleXSlider','sx'],['#gridScaleYSlider','sy'],['#gridOffsetXSlider','ox'],['#gridOffsetYSlider','oy']];
  for(const [sel,kind] of bindings){const el=document.querySelector(sel);if(el){el.addEventListener('input',()=>setPrecisionTune(kind,el.value));el.addEventListener('change',()=>setPrecisionTune(kind,el.value));}}
  const detect=document.querySelector('#precisionDetectBtn');if(detect)detect.onclick=()=>precisionDetectCurrentGrid();
  const edit=document.querySelector('#gridLineEditBtn');if(edit)edit.onclick=()=>{gridLineEditEnabled=!gridLineEditEnabled;updateGridScaleUi();};
  const resetLines=document.querySelector('#gridResetLinesBtn');if(resetLines)resetLines.onclick=async()=>{resetGridManualLines();await rerenderPrecisionGrid();};
  const resetTune=document.querySelector('#gridTuneResetBtn');if(resetTune)resetTune.onclick=async()=>{gridScaleXPct=100;gridScaleYPct=100;gridOffsetXPct=0;gridOffsetYPct=0;resetGridManualLines();await rerenderPrecisionGrid();};
  const resetAll=document.querySelector('#gridTuneResetAllBtn');if(resetAll)resetAll.onclick=async()=>{resetGridScalePct();if(currentStorageImageFile&&gridSnapMeta)await renderLockedGridPreview(currentStorageImageFile);};
  updateGridScaleUi();updateGridLockStateBadge();setupPrecisionGridCanvasEvents();
})();
