// Tiny RLE: run-length encode lines of capital letters (Node 22).
// Reads /input/<id>.in, writes the encoding to /output/<id>.out.
// Each run is its length in decimal followed by its letter: AAABBC -> 3A2B1C.
import{readFileSync as a,readdirSync as b,writeFileSync as c,mkdirSync as d}from"node:fs";const e=b("/input")[0],f=a("/input/"+e,"utf8").split("\n"),g=[];for(let h=1;h<=+f[0];h++){let i=f[h],j="",k=1;for(let l=1;l<=i.length;l++)i[l]==i[l-1]?k++:(j+=k+i[l-1],k=1);g.push(j)}d("/output",{recursive:!0});c("/output/"+e.slice(0,-3)+".out",g.join("\n")+"\n")
