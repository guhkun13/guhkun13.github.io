import*as T from'three';
// Senapan angin: popor kayu, laras, tuas pompa di bawah laras, tabung teropong.
export function senapanAngin(kayu){const g=new T.Group(),b=new T.MeshStandardMaterial({color:0x1b1d20,metalness:.85,roughness:.34}),s=new T.Shape();
 s.moveTo(-.62,-.17);s.lineTo(-.6,.015);s.quadraticCurveTo(-.4,.03,-.27,.0);s.quadraticCurveTo(-.2,-.035,-.13,.01);s.lineTo(.42,.012);s.quadraticCurveTo(.45,-.02,.41,-.035);s.lineTo(.08,-.05);s.lineTo(-.06,-.048);s.quadraticCurveTo(-.11,-.06,-.15,-.13);s.quadraticCurveTo(-.2,-.155,-.21,-.12);s.quadraticCurveTo(-.24,-.07,-.32,-.085);s.closePath();
 const q=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.022,bevelEnabled:true,bevelSize:.012,bevelThickness:.014,bevelSegments:6,curveSegments:24}),kayu);q.position.z=-.011;g.add(q);
 const c=(r,l,x,y,m=b,R=r)=>{const o=new T.Mesh(new T.CylinderGeometry(R,r,l,32),m);o.rotation.z=-Math.PI/2;o.position.set(x,y,0);g.add(o);return o};
 c(.019,.42,.06,.034);c(.0095,.52,.5,.036);c(.013,.06,.75,.036);c(.012,.34,.44,.008);c(.006,.36,.42,-.045);c(.014,.03,.6,-.045);
 c(.0135,.26,-.0,.092);c(.0135,.05,.14,.092,b,.021);c(.021,.05,.19,.092);c(.018,.05,-.14,.092);for(const x of[-.06,.07]){const o=new T.Mesh(new T.BoxGeometry(.02,.045,.022),b);o.position.set(x,.066,0);g.add(o)}
 const t=new T.Mesh(new T.TorusGeometry(.028,.003,10,30),b);t.scale.x=1.35;t.position.set(-.09,-.07,0);g.add(t);const p=new T.Mesh(new T.TorusGeometry(.017,.003,8,16,2),b);p.position.set(-.085,-.06,0);p.rotation.z=2.2;g.add(p);
 g.traverse(o=>{o.castShadow=o.receiveShadow=true});return g}
