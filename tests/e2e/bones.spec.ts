import { test, expect } from '@playwright/test';
import { bones } from '../../src/features/bones/boneData';
test('puzzle complet, refresh și progres pe pagina Oase', async ({page})=>{
 await page.goto('/#/oase/schelet');
 for(const [i,b] of bones.entries()){
  await page.getByRole('button',{name:b.label,exact:true}).press('Enter');
  await page.getByRole('button',{name:`Destinația ${i+1}: ${b.destination}`,exact:true}).press('Enter');
 }
 await expect(page.getByText('Felicitări! Ai completat activitatea!')).toBeVisible();
 await page.getByRole('link',{name:'Continuă explorarea'}).click();await page.reload();
 await expect(page.getByText('01 / 03 · ✓ Completat')).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBe(true);
});
test('trei greșeli, blocare și restart', async({page})=>{
 await page.goto('/#/oase/schelet');
 for(let i=0;i<3;i++){await page.getByRole('button',{name:'Craniu',exact:true}).click();await page.getByRole('button',{name:'Destinația 2: maxilar inferior',exact:true}).click();}
 await expect(page.getByLabel('0 vieți',{exact:true})).toBeVisible();
 await expect(page.getByRole('button',{name:'Craniu',exact:true})).toBeDisabled();
 await page.getByRole('button',{name:'Începe din nou'}).click();
 await expect(page.getByLabel('3 vieți',{exact:true})).toBeVisible();
});
test('atlas accesibil și fără depășirea ecranului', async({page})=>{
 await page.goto('/#/oase/structura');
 await page.getByRole('button',{name:'3. Țesut osos spongios',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Țesut osos spongios',exact:true})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBe(true);
});
