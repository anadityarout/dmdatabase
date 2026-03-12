// AwsSeo.ts

const API =
"https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com/seo";

export interface SeoItem {

title: string
link: string
pageName: string
pageTitle: string
pageURL: string
status: string

metaTitle: string
metaKeywords: string
metaDescription: string

created?: string

}

/* ===============================
GET SEO DATA
=============================== */

export const getSeoPages =
async (): Promise<SeoItem[]> => {

try {

const res =
await fetch(API);

if (!res.ok)
throw new Error("Failed to fetch SEO");

return await res.json();

}
catch (err) {

console.error("GET SEO Error:",err);

return [];

}

};


/* ===============================
SAVE SEO DATA
=============================== */

export const saveSeoPages =
async (data: SeoItem | SeoItem[]) => {

try {

const res =
await fetch(API,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(data)

});

if (!res.ok)
throw new Error("Save SEO failed");

return await res.json();

}
catch (err) {

console.error("Save SEO Error:",err);

throw err;

}

};


/* ===============================
DELETE SEO
=============================== */

/* ===============================
DELETE SEO
=============================== */

export const deleteSeoPage =
async (pageName:string) => {

try {

const res =
await fetch(API,{

method:"DELETE",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({ pageName })

});

if (!res.ok)
throw new Error("Delete failed");

return await res.json();

}
catch (err) {

console.error("Delete SEO Error:",err);

throw err;

}

};