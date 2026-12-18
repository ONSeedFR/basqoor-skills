const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
const revision = execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
const repo = 'https://github.com/ONSeedFR/basqoor-skills';
const skills = fs.readdirSync('skills',{withFileTypes:true}).filter(entry=>entry.isDirectory()).map(({name:id})=>{
  const file = 'skills/'+id+'/SKILL.md';
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) || id.length>64 || !fs.lstatSync(file).isFile()) throw Error(file);
  const text = fs.readFileSync(file,'utf8').trim().replace(/\r/g,'');
  const [header,title,goal,...body] = text.split(/\n\s*\n/);
  const steps = body.join('\n').split('\n');
  if (text.length>4000 || !header.startsWith('---\nname: '+id+'\ndescription: ') ||
      !/^---\nname: .+\ndescription: \S.*\n---$/.test(header) ||
      !/^# \S.{0,119}$/.test(title||'') || !/^\S.{0,239}\.$/.test(goal||'') ||
      steps.length<3 || steps.some((s,i)=>!s.startsWith((i+1)+'. ') || !s.replace(/^\d+\. /,'').trim()))
    throw Error('Invalid metadata, title, goal or numbered instructions in '+file);
  return {id,title:title.slice(2),goal:goal.slice(0,-1),instructions:steps.map(s=>s.replace(/^\d+\. /,''))};
});
const json = JSON.stringify({repo,revision,skills},null,2)+'\n';
if (!skills.length || skills.length>100 || Buffer.byteLength(json)>512000) throw Error('Invalid catalog size');
process.stdout.write(json);
