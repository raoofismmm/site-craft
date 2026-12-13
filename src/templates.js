const palettes = [
 ['#101827','#20c7a5','#f4f7fb'],['#21152f','#e9a5ff','#fff8f0'],['#182a45','#ffb454','#f7f8fc'],['#132b27','#b8e986','#f6fff4'],['#321d1d','#ff7777','#fff8f5'],['#1e2140','#9aa7ff','#f8f8ff'],['#29251d','#e8c77b','#fffdf5'],['#142d3b','#63d5ef','#f2fbff'],['#2c1e28','#f29bbd','#fff8fb'],['#20252c','#d7e0e8','#ffffff']
];
const categories = [
 ['Restaurant & Cafe',['Bistro','Coffee House','Fine Dining','Bakery','Food Truck']],
 ['Retail & Shopping',['Fashion Store','Electronics','Beauty Shop','Furniture','Organic Market']],
 ['Portfolio & Personal',['Creative Portfolio','Photographer','Designer','Freelancer','Personal Brand']],
 ['Services & Business',['Agency','Consultant','Salon & Spa','Fitness Studio','Real Estate']],
 ['Events & Community',['Wedding','Event Landing','Conference','Community','Nonprofit']],
 ['Travel & Hospitality',['Hotel','Travel Agency','Tour Guide','Resort','Homestay']],
 ['Education & Technology',['Online Course','School','SaaS Product','App Landing','Tech Startup']],
 ['Health & Wellness',['Dental Clinic','Medical Practice','Yoga Studio','Nutritionist','Wellness Coach']],
 ['Home & Lifestyle',['Interior Design','Architecture','Gardening','Pet Care','Home Services']],
 ['Creative & Other',['Artist','Music Artist','Book Author','Podcast','Coming Soon']]
];
const layouts = ['split','center','editorial','cards','minimal'];
const descriptions = ['A welcoming online presence with clear calls to action.','A polished layout designed to showcase your best work.','A modern, responsive design with room for your story.'];
export const templates = categories.flatMap(([category,names], groupIndex)=>names.map((name,index)=>{
 const n=groupIndex*5+index, p=palettes[n%palettes.length];
 return {id:`template-${n+1}`,name,category,layout:layouts[n%layouts.length],bg:p[0],accent:p[1],surface:p[2],description:descriptions[n%3],tag:n%4===0?'Popular':n%4===1?'Modern':n%4===2?'Clean':'Bold'};
}));
export const defaultPage = (template,storeName='Your Store')=>({
 title:storeName, tagline:'A little something worth discovering.', about:'Tell visitors what makes your business special. Share your story, your values and what you offer.', buttonText:'Get in touch', buttonUrl:'#contact', background:template.bg, accent:template.accent, surface:template.surface, backgroundImage:'', heroImage:'', gallery:[], sections:[{id:'about',type:'about',title:'A little about us',body:'We believe in thoughtful details, great service and making every experience memorable.'},{id:'offerings',type:'cards',title:'What we offer',body:'Showcase your products, services or best-selling items here.'}], links:[], contact:{email:'',phone:'',address:''}, socials:{instagram:'',facebook:'',youtube:'',whatsapp:'',linkedin:''}, published:false
});
