import {useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import type {Segment} from './gcode';
export function Spatial({segments,step}:{segments:Segment[],step:number}){
const host=useRef<HTMLDivElement>(null),marker=useRef<THREE.Mesh|null>(null),lines=useRef<THREE.Line[]>([]),[error,E]=useState('');
useEffect(()=>{const el=host.current;if(!el)return;let renderer:THREE.WebGLRenderer;try{renderer=new THREE.WebGLRenderer({antialias:true})}catch{E('WebGL недоступен. Используйте 2D.');return}E('');renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));el.appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x101923);const camera=new THREE.PerspectiveCamera(45,1,.1,10000);
const v=(x:number,y:number,z:number)=>new THREE.Vector3(x,z,-y);
const points=[v(0,0,0),...segments.map(s=>v(s.x,s.y,s.z))];const bounds=new THREE.Box3().setFromPoints(points);const center=bounds.getCenter(new THREE.Vector3());const size=Math.max(10,bounds.getSize(new THREE.Vector3()).length());camera.near=size/1000;camera.far=size*100;camera.position.copy(center).add(new THREE.Vector3(size,size*.85,size));camera.updateProjectionMatrix();
const controls=new OrbitControls(camera,renderer.domElement);controls.target.copy(center);controls.update();
const grid=new THREE.GridHelper(size*2,20,0x64748b,0x293747);grid.position.set(center.x,0,center.z);scene.add(grid);scene.add(new THREE.AxesHelper(size*.35));
lines.current=segments.map(s=>{const geometry=new THREE.BufferGeometry().setFromPoints([v(s.x0,s.y0,s.z0),v(s.x,s.y,s.z)]);const material=new THREE.LineBasicMaterial({color:s.rapid?0xf5b942:0x38bdf8,transparent:true,opacity:.25});const line=new THREE.Line(geometry,material);scene.add(line);return line});
const tool=new THREE.Mesh(new THREE.CylinderGeometry(size*.012,size*.012,size*.10,16),new THREE.MeshBasicMaterial({color:0xf5b942}));tool.geometry.translate(0,size*.05,0);scene.add(tool);marker.current=tool;
const render=()=>renderer.render(scene,camera);const resize=()=>{const w=Math.max(1,el.clientWidth),h=300;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();render()};const observer=new ResizeObserver(resize);observer.observe(el);resize();controls.addEventListener('change',render);renderer.setAnimationLoop(render);
return()=>{observer.disconnect();renderer.setAnimationLoop(null);controls.dispose();scene.traverse(o=>{if(o instanceof THREE.Mesh||o instanceof THREE.Line){o.geometry.dispose();const m=o.material;if(Array.isArray(m))m.forEach(x=>x.dispose());else m.dispose()}});renderer.dispose();renderer.domElement.remove();marker.current=null;lines.current=[]};
},[segments]);
useEffect(()=>{const s=segments[step-1];marker.current?.position.set(s?.x??0,s?.z??0,-(s?.y??0));lines.current.forEach((l,i)=>{(l.material as THREE.LineBasicMaterial).opacity=i<step?1:.25})},[segments,step]);
return <div><div ref={host} style={{width:'100%',minWidth:0,overflow:'hidden',borderRadius:8}} aria-label="Трёхмерная траектория XYZ"/>{error?<p role="status">{error}</p>:<small>Вращение: перетаскивание. Масштаб: колесо или жест двумя пальцами. X — красная, Y — синяя (отрицательное направление синей оси сцены), Z — зелёная.</small>}</div>
}
