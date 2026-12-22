/* Dong Hanh 3D — canh xin xam dung Three.js (MIT, tu host, xem
   assets/vendor/LICENSE-three.txt) + van go Poly Haven CC0
   (american_walnut_veneer, thu nho 512px). Khong watermark, khong phi.
   May yeu / giam chuyen dong: dung yen mot khung. Khong WebGL: giu ban CSS. */
import * as THREE from "./vendor/three.module.min.js";
import { RoomEnvironment } from "./vendor/RoomEnvironment.js";


let MAX_ANISO = 8;
function canvasTex(w, h, draw, aniso) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso || MAX_ANISO; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; /*banTho3DNet2228*/
  return t;
}
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function init(cv, mini) {
  const mode = cv.dataset.dh3d || (mini ? "mini" : "tube");
  const isAltar = mode === "altar";
  const isBurner = mode === "burner", isTube = mode === "tube" || isAltar;
  /*ongDuPhong0717: chi an ong du phong sau khung 3D dau tien ve xong;
    3D loi/treo giua chung thi ong inline van hien, khong den trong*/
  const _fb = document.getElementById("xamTubeWrap"); let _fbShown = true;
  /*ongLuonHien0724: tat han an ong du phong - ong LUON hien z5,
    3D chi lop phu sau ong (z1, opacity .9, khong bat cham), sang hay
    den deu khong che duoc ong. v=true: canvas den/loi -> an canvas;
    v=false: canvas sang -> hien canvas sau ong. Ong khong bao gio an.*/
  /*canhChinh0734: ong tro xoa khoi khung dau, khong bao gio hien lai;
    canh chinh altarStill hien ngay, 3D sang thi phu len, den/loi thi
    an canvas de altarStill van la canh chinh, khong den trong*/
  /*banTho3DGoc0755: canh 3D goc la canh chinh duy nhat, canvas luon
    hien opacity 1, khong cong diem anh, khong anh/hoat hinh tinh.
    v=true chi ghi trang thai loi, khong an canvas (nen son mai sau).*/
  const fbShow = v => { if (!isTube) return; _fbShown = false;
    if (_fb) { _fb.style.display = "none"; }
    cv.style.zIndex = "1"; cv.style.pointerEvents = "none";
    cv.style.opacity = "1"; cv.style.display = "";
    document.body.classList.toggle("xam3d-on", !v);
    document.body.classList.toggle("xam3d-fail", v); };
  /*ongSang0721: doc diem anh that ngay sau render (cung luot, buffer chua bi xoa).
    Khung den/trong thi KHONG an ong du phong; chi an khi co du diem sang
    o 3 vung: ong giua + hai den long. Mau nho 16x16 moi vung, re. */
  const _pxBuf = new Uint8Array(16 * 16 * 4);
  const canvasBright = () => {
    try {
      const gl = renderer.getContext(), W = cv.width, H = cv.height;
      if (!gl || W < 32 || H < 32) return false;
      let bright = 0;
      for (const [fx, fy] of [[0.5, 0.45], [0.2, 0.4], [0.8, 0.4]]) {
        const x = Math.max(0, Math.min(W - 16, Math.round(W * fx) - 8));
        const y = Math.max(0, Math.min(H - 16, Math.round(H * fy) - 8));
        gl.readPixels(x, y, 16, 16, gl.RGBA, gl.UNSIGNED_BYTE, _pxBuf);
        for (let i = 0; i < _pxBuf.length; i += 4)
          if (_pxBuf[i + 3] > 16 && _pxBuf[i] + _pxBuf[i + 1] + _pxBuf[i + 2] > 120) bright++;
      }
      return bright >= 16;
    } catch (e) { return false; }
  };
  const fbSync = () => fbShow(false); /*banTho3DGoc0755 bo cong sang*/
  const bowlHidden = isTube && !isAltar;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer; /*xam3d1824: iPhone loi WebGL mot lan khong roi du phong vinh vien, thu lai nhe hon*/
  const _isIOS=/iPhone|iPad|iPod/.test(navigator.userAgent);
  const _tries=mini?[["low-power",false]]:isAltar?(_isIOS?[["low-power",true],["low-power",false],["default",false]]:[["high-performance",true],["high-performance",false],["low-power",false]]):_isIOS?[["low-power",false],["default",false]]:[["high-performance",false],["low-power",false],["default",false]]; /*banTho3DNet2228: MSAA bat truoc cho ban tho*/
  for(const [pp,aa] of _tries){ try{ renderer=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:aa,powerPreference:pp,stencil:false}); if(renderer)break; }catch(e){ renderer=null; } }
  if(!renderer){ fbShow(true); return; }
  /*ongDuPhong0717: chua an du phong o day, cho khung dau tien*/
  let ctxLost = false;
  cv.addEventListener("webglcontextlost",e=>{e.preventDefault();ctxLost=true; /*xam3d1824*/
    const ext=renderer.getContext().getExtension("WEBGL_lose_context");
    setTimeout(()=>{ try{ ext&&ext.restoreContext(); }catch(_){} },700);
    setTimeout(()=>{ if(ctxLost){ fbShow(true); } },3500); /*banTho3DGoc0755 khong an canvas*/});
  cv.addEventListener("webglcontextrestored",()=>{ctxLost=false;cv.style.display="";
    fbShow(true); /*ongDuPhong0717 cho khung ve lai moi an du phong*/
    lastRW=0;lastRH=0;lastRD=0;resize();kick();});
  renderer.shadowMap.enabled = !mini;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.type = THREE.PCFShadowMap; /*tbtSau1338: PCFSoft+radius6 qua dat tren GPU yeu*/
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.94;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  MAX_ANISO = Math.min(8, renderer.capabilities.getMaxAnisotropy()); /*banTho3DNet2228*/
  const scene = new THREE.Scene();
  const _coarseMobile = !mini && innerWidth < 640 && window.matchMedia && matchMedia("(pointer:coarse)").matches; /*tbtTiep1343: dien thoai bo PMREM phong, den chinh du sang, bot tac vu khoi tao + shader*/
  const pmrem = (mini || _coarseMobile) ? null : new THREE.PMREMGenerator(renderer);
  const roomEnv = (mini || _coarseMobile) ? null : new RoomEnvironment();
  if (!mini && !_coarseMobile) { scene.environment = pmrem.fromScene(roomEnv, 0.04).texture;
    pmrem.dispose();
    roomEnv.traverse(o => { if (o.geometry) o.geometry.dispose();
      if (o.material) o.material.dispose(); });
    scene.environmentIntensity = 0.26; }

  const camera = new THREE.PerspectiveCamera(37, 1, 0.1, 60);
  camera.position.set(0, 2.35, 8.1);

  /* ---- anh sang ---- */
  scene.add(new THREE.HemisphereLight(0xffe6c4, 0x2a1608, mini ? 0.68 : 0.64));
  const key = new THREE.SpotLight(0xffd9a0, isAltar ? 90 : 115, 30, 0.72, 0.9, 1.6);
  key.position.set(3.4, 6.4, 5.2); key.castShadow = !mini;
  key.shadow.mapSize.set(mini ? 384 : 1024, mini ? 384 : 1024); /*banTho3DNet2228*/ /*tbtTiep1343*/ /*tbtSau1338*/ /* perfGiat1648 mobile shadow nhe */ key.shadow.bias = -0.0002; key.shadow.normalBias = 0.02;
  key.shadow.camera.near = 2; key.shadow.camera.far = 18; key.shadow.camera.left = -4; key.shadow.camera.right = 4; key.shadow.camera.top = 5; key.shadow.camera.bottom = -2;
  key.shadow.radius = 6; scene.add(key);
  const rim = new THREE.DirectionalLight(0xffb36b, mini ? 1.5 : 1.65);
  rim.position.set(-4, 3.4, -3.5); scene.add(rim);

  /* ---- vat lieu ---- */
  const physMat = p => { /*tbt1325: bo lop clearcoat vat ly, fragment nhe hon han*/
    const { clearcoat, clearcoatRoughness, ...rest } = p;
    return new THREE.MeshStandardMaterial(rest); };
  const walnut = new THREE.TextureLoader().load("data:image/webp;base64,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",()=>{try{kick(450)}catch(e){}} /*tbtTiep1343: van go ve xong ve lai mot nhip*/);
  walnut.colorSpace = THREE.SRGBColorSpace;
  walnut.wrapS = walnut.wrapT = THREE.RepeatWrapping; walnut.anisotropy = MAX_ANISO;
  const woodDark = physMat({
    map: walnut, color: 0xa9763f, roughness: 0.58, clearcoat: 0.28, clearcoatRoughness: 0.5 });
  const woodTable = physMat({
    map: walnut, color: 0x6e4526, roughness: 0.5, clearcoat: 0.4, clearcoatRoughness: 0.4 });
  if (!mini) { woodTable.map = walnut.clone(); woodTable.map.repeat.set(3, 3); woodTable.map.needsUpdate = true; }
  const gold = new THREE.MeshStandardMaterial({ color: 0xc99b4a, metalness: 0.92, roughness: 0.4 });
  const lacquer = physMat({ color: 0x7e2a1e, roughness: 0.45, clearcoat: 0.4, clearcoatRoughness: 0.4 });
  const bamboo = new THREE.MeshStandardMaterial({ color: 0xb98f52, roughness: 0.92 });
  const velvet = new THREE.MeshStandardMaterial({ color: 0x6e1f14, roughness: 1 });

  const root = new THREE.Group(); scene.add(root);
  const shadowed = m => { m.castShadow = true; m.receiveShadow = true; return m; };

  /* ---- cong tron (moon gate) + hao quang sau ---- */
  const gate = shadowed(new THREE.Mesh(new THREE.TorusGeometry(isAltar ? 2.16 : 2.42, 0.045, 12, mini ? 44 : 96), gold));
  gate.position.set(0, isAltar ? 1.8 : 1.98, -1.55); root.add(gate);
  const gate2 = new THREE.Mesh(new THREE.TorusGeometry(isAltar ? 2.0 : 2.24, 0.016, 6, mini ? 36 : 36),
    new THREE.MeshStandardMaterial({ color: 0x8c2f22, roughness: 0.4, metalness: 0.3 }));
  gate2.position.copy(gate.position); root.add(gate2);

  /* ---- ban tho ---- */
  const table = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(2.55, 2.3, 0.2, mini ? 32 : 72), woodTable));
  table.position.y = -0.1; root.add(table);
  const tableRim = shadowed(new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.035, 8, mini ? 32 : 36), gold));
  tableRim.rotation.x = Math.PI / 2; tableRim.position.y = 0.0; root.add(tableRim);
  const cloth = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.18, 0.045, mini ? 28 : 28), velvet));
  cloth.position.y = 0.022; root.add(cloth);
  const clothRing = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.014, 6, mini ? 28 : 32), gold);
  clothRing.rotation.x = Math.PI / 2; clothRing.position.y = 0.046; root.add(clothRing);
  const pedestal = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.75, 0.34, mini ? 28 : 28), woodTable));
  pedestal.position.y = -0.36; root.add(pedestal);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(7, mini ? 24 : 24),
    new THREE.ShadowMaterial({ opacity: 0.34 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -0.21; floor.receiveShadow = true; floor.visible = !mini; root.add(floor);
  /* Bong tiep xuc mem duoi ban tho (ky thuat ContactShadows cua drei, tu dung 0KB) */
  if (!mini) {
    const csC = document.createElement('canvas'); csC.width = csC.height = 192;
    const csX = csC.getContext('2d');
    const csG = csX.createRadialGradient(96,96,8,96,96,96);
    csG.addColorStop(0,'rgba(0,0,0,.52)'); csG.addColorStop(.55,'rgba(0,0,0,.28)'); csG.addColorStop(1,'rgba(0,0,0,0)');
    csX.fillStyle = csG; csX.fillRect(0,0,192,192);
    const cs = new THREE.Mesh(new THREE.PlaneGeometry(6.4,3.4),
      new THREE.MeshBasicMaterial({ map:new THREE.CanvasTexture(csC), transparent:true, depthWrite:false }));
    cs.rotation.x = -Math.PI/2; cs.position.set(0,-0.205,0.15); root.add(cs);
  }

  /* ---- ong xam ---- */
  const tubeG = new THREE.Group(); tubeG.position.set(0, 0.045, isAltar ? -0.62 : 0); if (isAltar) tubeG.scale.setScalar(0.94); root.add(tubeG);
  const profile = [[0.001, 0], [0.52, 0], [0.62, 0.05], [0.66, 0.16], [0.63, 0.34],
    [0.615, 0.95], [0.63, 1.42], [0.68, 1.56], [0.68, 1.66], [0.60, 1.72], [0.52, 1.72], [0.52, 1.58]]
    .map(p => new THREE.Vector2(p[0], p[1]));
  const tube = shadowed(new THREE.Mesh(new THREE.LatheGeometry(profile, mini ? 40 : 44), woodDark));
  tubeG.add(tube);
  const inner = new THREE.Mesh(new THREE.CircleGeometry(0.52, mini ? 20 : 24),
    new THREE.MeshStandardMaterial({ color: 0x1c0f06, roughness: 1 }));
  inner.rotation.x = -Math.PI / 2; inner.position.y = 1.6; tubeG.add(inner);
  [[1.66, 0.685], [0.17, 0.665]].forEach(([y, r]) => {
    const band = shadowed(new THREE.Mesh(new THREE.TorusGeometry(r, 0.028, 6, mini ? 28 : 32), gold));
    band.rotation.x = Math.PI / 2; band.position.y = y; tubeG.add(band);
  });
  const redBand = shadowed(new THREE.Mesh(
    new THREE.CylinderGeometry(0.632, 0.632, 0.17, mini ? 28 : 32, 1, true), lacquer));
  redBand.position.y = 0.42; tubeG.add(redBand);
  /* medallion chu Phuc */
  const medTex = canvasTex(isBurner ? 64 : mini ? 256 : 768, isBurner ? 64 : mini ? 256 : 768, (x) => { if (isBurner) return; x.scale(mini ? .5 : 1.5, mini ? .5 : 1.5);
    x.clearRect(0, 0, 512, 512);
    x.beginPath(); x.arc(256, 256, 238, 0, 7); x.fillStyle = "#8c2f22"; x.fill();
    x.lineWidth = 13; x.strokeStyle = "#d9a94f"; x.stroke();
    x.beginPath(); x.arc(256, 256, 202, 0, 7); x.lineWidth = 4;
    x.strokeStyle = "rgba(247,232,201,.85)"; x.stroke();
    for (let i = 0; i < 24; i++) {
      const a = i / 24 * Math.PI * 2;
      x.save(); x.translate(256 + Math.cos(a) * 220, 256 + Math.sin(a) * 220);
      x.rotate(a + Math.PI / 4); x.fillStyle = "#e8cf9f"; x.fillRect(-8, -8, 16, 16); x.restore();
    }
    x.fillStyle = "#f7e8c9"; x.font = "250px Georgia,'Times New Roman',serif";
    x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("福", 256, 268);
  });
  const med = new THREE.Mesh(new THREE.CircleGeometry(0.4, mini ? 24 : 24),
    physMat({ map: medTex, transparent: true, roughness: 0.52, clearcoat: 0.25 }));
  med.position.set(0, 1.02, 0.628); tubeG.add(med);
  const medRing = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.022, mini ? 8 : 6, mini ? 24 : 32), gold));
  medRing.position.copy(med.position); tubeG.add(medRing);

  /* ---- que xam (instanced) ---- */
  const N = mini ? 56 : 84;
  const stickGeo = new THREE.BoxGeometry(0.062, 1, 0.02);
  stickGeo.translate(0, 0.5, 0);
  const sticks = new THREE.InstancedMesh(stickGeo, bamboo, N);
  const tipGeo = new THREE.BoxGeometry(0.064, 0.17, 0.022); tipGeo.translate(0, 0.08, 0);
  const tipMat = new THREE.MeshStandardMaterial({ color: 0x93331f, roughness: 0.78 });
  const tips = new THREE.InstancedMesh(tipGeo, tipMat, N);
  sticks.castShadow = true;
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(),
    v = new THREE.Vector3(), s = new THREE.Vector3(), col = new THREE.Color(), topV = new THREE.Vector3();
  const stickBase = [];
  for (let i = 0; i < N; i++) {
    const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 0.4;
    const px = Math.cos(a) * r, pz = Math.sin(a) * r;
    const len = 1.15 + rnd() * 0.55;
    const tx = (rnd() - 0.5) * 0.34 + px * 0.35, tz = (rnd() - 0.5) * 0.34 + pz * 0.35;
    stickBase.push({ px, pz, len, tx, tz, ry: rnd() * Math.PI, ph: rnd() * 6.28 });
    col.setHSL(0.1 + rnd() * 0.02, 0.4, 0.42 + rnd() * 0.1);
    sticks.setColorAt(i, col);
  }
  sticks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  tips.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  tubeG.add(sticks, tips);
  function layoutSticks(t, shake) {
    for (let i = 0; i < N; i++) {
      const b = stickBase[i];
      const sw = Math.sin(t * 46 + b.ph), wob = shake * sw * 0.16;
      e.set(b.tx + wob, b.ry, b.tz + wob * 0.7); q.setFromEuler(e);
      v.set(b.px, 1.28 + shake * Math.abs(sw) * 0.14, b.pz);
      s.set(1, b.len, 1); m4.compose(v, q, s); sticks.setMatrixAt(i, m4);
      const top = topV.set(0, b.len - 0.16, 0).applyQuaternion(q).add(v);
      s.set(1, 1, 1); m4.compose(top, q, s); tips.setMatrixAt(i, m4);
    }
    sticks.instanceMatrix.needsUpdate = true; tips.instanceMatrix.needsUpdate = true;
  }
  layoutSticks(0, 0);

  /* que roi ra */
  const fallG = new THREE.Group();
  const fallStick = shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.5, 0.018), bamboo));
  const fallTip = new THREE.Mesh(new THREE.BoxGeometry(0.057, 0.2, 0.02), tipMat);
  fallTip.position.y = 0.65; fallG.add(fallStick, fallTip);
  fallG.visible = false; root.add(fallG);
  let fallT = -1;

  /* ---- que xam bay ra phong to: in so xam, ten que, hang tren than que ---- */
  const heroG = new THREE.Group(); heroG.visible = false; root.add(heroG);
  let heroT = -1, heroFaceMat = null, heroCoreGeo = null, heroFaceGeo = null, heroCoreMat = null;
  function heroTexture(d) {
    return canvasTex(480, 1750, (x, w, h) => { x.scale(1.25, 1.25); w = 384; h = 1400;
      const g = x.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, "#b98d4a"); g.addColorStop(0.18, "#e0c48c");
      g.addColorStop(0.82, "#e0c48c"); g.addColorStop(1, "#a87c3e");
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.strokeStyle = "rgba(122,84,32,.22)"; x.lineWidth = 2;
      for (let i = 0; i < 26; i++) { const px = 14 + i * 14.5;
        x.beginPath(); x.moveTo(px, 0); x.bezierCurveTo(px + 5, h * .33, px - 5, h * .66, px + 3, h); x.stroke(); }
      x.fillStyle = "#7e2a1e"; x.fillRect(0, 0, w, 150);
      x.fillStyle = "#d9a94f"; x.fillRect(0, 150, w, 10); x.fillRect(0, h - 16, w, 16);
      x.strokeStyle = "#6e2418"; x.lineWidth = 10; x.strokeRect(20, 182, w - 40, h - 232);
      x.textAlign = "center"; x.textBaseline = "middle";
      /* Chu vua be ngang que: do that roi thu, khong xen hai ben (thay phe 09:51 19/12) */
      const fit = (txt, size, maxW) => { let f = size;
        x.font = "900 " + f + "px Georgia,'Times New Roman',serif";
        const mw = x.measureText(txt).width;
        if (mw > maxW) { f = Math.max(28, Math.floor(f * maxW / mw));
          x.font = "900 " + f + "px Georgia,'Times New Roman',serif"; }
        return f; };
      x.fillStyle = "#fff3d6"; fit("XĂM SỐ " + d.so, 72, w - 72);
      x.fillText("XĂM SỐ " + d.so, w / 2, 78);
      const words = String(d.ten || "").trim().split(/\s+/).filter(Boolean);
      const maxLen = Math.max.apply(null, words.map(wd => wd.length).concat([1]));
      let fs = Math.min(170, Math.floor(268 / (maxLen * 0.62)));
      fs = Math.min(fs, Math.floor(840 / Math.max(words.length, 1) / 1.22));
      words.forEach(wd => { fs = Math.min(fs, fit(wd, fs, w - 116)); });
      x.fillStyle = "#241103"; x.strokeStyle = "#241103"; x.lineWidth = Math.max(2, fs*0.035); x.font = "900 " + fs + "px Georgia,'Times New Roman',serif";
      const step = fs * 1.24, top = 640 - step * words.length / 2;
      words.forEach((wd, i) => { const yy = top + step * i + step / 2; x.strokeText(wd, w / 2, yy); x.fillText(wd, w / 2, yy); });
      const sealY = h - 150;
      x.fillStyle = "#7e2a1e"; x.beginPath(); x.arc(w / 2, sealY, 82, 0, 7); x.fill();
      x.lineWidth = 5; x.strokeStyle = "#d9a94f"; x.stroke();
      x.fillStyle = "#fff3d6"; fit("Hạng", 48, 120);
      x.fillText("Hạng", w / 2, sealY - 30);
      fit(String(d.hangTen || ""), 60, 128); x.fillText(String(d.hangTen || ""), w / 2, sealY + 36);
    });
  }
  function buildHero(d) {
    const seenMat = new Set();
    while (heroG.children.length) { const c = heroG.children.pop();
      if (c.material && c.material !== heroCoreMat && !seenMat.has(c.material)) {
        seenMat.add(c.material);
        if (c.material.map) c.material.map.dispose(); c.material.dispose(); }
      heroG.remove(c); }
    if (!heroCoreGeo) { heroCoreGeo = new THREE.BoxGeometry(0.8, 2.9, 0.07);
      heroFaceGeo = new THREE.PlaneGeometry(0.8, 2.9);
      heroCoreMat = new THREE.MeshStandardMaterial({ color: 0xb98d4a, roughness: 0.75 }); }
    const tex = heroTexture(d);
    tex.anisotropy = MAX_ANISO;
    heroFaceMat = new THREE.MeshBasicMaterial({ map: tex });
    const core = shadowed(new THREE.Mesh(heroCoreGeo, heroCoreMat));
    const face = new THREE.Mesh(heroFaceGeo, heroFaceMat);
    face.position.z = 0.037;
    const back = face.clone(); back.rotation.y = Math.PI; back.position.z = -0.037;
    heroG.add(core, face, back);
    heroG.visible = true; heroT = 0; fallG.visible = false; fallT = 2; kick();
  }
  addEventListener("dhtl-xam-hero", ev => { if (isTube && ev.detail) buildHero(ev.detail); });

  /* ---- den long ---- */
  const lanternTex = canvasTex(mini ? 256 : 1024, mini ? 192 : 768, (x, w, h) => { x.scale(mini ? .5 : 2, mini ? .5 : 2); w = 512; h = 384;
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#c0442c"); g.addColorStop(0.5, "#e0583a"); g.addColorStop(1, "#a83a26");
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.strokeStyle = "rgba(90,20,8,.45)"; x.lineWidth = 3;
    for (let i = 0; i <= 16; i++) { x.beginPath(); x.moveTo(i * w / 16, 0); x.lineTo(i * w / 16, h); x.stroke(); }
    x.fillStyle = "rgba(247,232,201,.92)"; x.font = "120px Georgia,serif";
    x.textAlign = "center"; x.textBaseline = "middle";
    x.fillText("福", w / 4, h / 2); x.fillText("祿", w * 3 / 4, h / 2);
  });
  const lanterns = [];
  const lanStringGeo = new THREE.CylinderGeometry(0.008, 0.008, 1.5, 6);
  const lanStringMat = new THREE.MeshBasicMaterial({ color: 0x3a2818 });
  const lanBodyGeo = new THREE.SphereGeometry(0.46, mini ? 18 : 32, mini ? 12 : 24);
  const lanBodyMat = new THREE.MeshStandardMaterial({ map: lanternTex, emissive: 0xff5a30,
    emissiveMap: lanternTex, emissiveIntensity: 0.55, roughness: 0.7 });
  const lanCapGeo = new THREE.CylinderGeometry(0.17, 0.2, 0.09, mini ? 10 : 14);
  const lanTasselGeo = new THREE.CylinderGeometry(0.02, 0.075, 0.42, mini ? 8 : 10);
  const lanTasselMat = new THREE.MeshStandardMaterial({ color: 0xc0442c, roughness: 0.9 });
  [-2.15, 2.15].forEach((lx, li) => {
    const g = new THREE.Group(); g.position.set(lx, 4.35, -0.75); root.add(g);
    const string = new THREE.Mesh(lanStringGeo, lanStringMat);
    string.position.y = -0.75; g.add(string);
    const body = new THREE.Mesh(lanBodyGeo, lanBodyMat);
    body.scale.y = 0.84; body.position.y = -1.85; g.add(body);
    [-1.48, -2.22].forEach(y => {
      const cap = shadowed(new THREE.Mesh(lanCapGeo, gold));
      cap.position.y = y; g.add(cap);
    });
    const tassel = new THREE.Mesh(lanTasselGeo, lanTasselMat);
    tassel.position.y = -2.48; g.add(tassel);
    const pl = { intensity: 9 }; /*tbt1325: den long phat sang bang emissive, bo 2 point light*/
    
    lanterns.push({ g, ph: li * 2.1, pl });
  });

  /* ---- lu huong dong + nhang cam tung cay (thay lenh 10:24 19/12/2026)
     Lu dong chan/quai/hoa van/tro vom; nhang chan do than huong dau chay,
     nhap la mot cay bay vao cam xuong tro nay nhe, khoi theo tung cay. ---- */
  const bowlG = new THREE.Group(); bowlG.position.set(0, 0, isAltar ? 1.54 : 1.55); bowlG.scale.setScalar(isAltar ? 0.99 : 1.25); root.add(bowlG);
  const bronzeTex = canvasTex(bowlHidden ? 64 : mini ? 256 : 768, bowlHidden ? 64 : mini ? 128 : 384, (x, w, h) => { if (bowlHidden) return; x.scale(mini ? .5 : 1.5, mini ? .5 : 1.5); w = 512; h = 256;
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#9a743f"); g.addColorStop(0.45, "#7d5a2e");
    g.addColorStop(0.75, "#8f6a38"); g.addColorStop(1, "#5e421f");
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let i = 0; i < (mini ? 70 : 150); i++) { /* patina + vet oxy hoa */
      x.fillStyle = "rgba(" + (40 + rnd() * 60 | 0) + "," + (52 + rnd() * 40 | 0) + ",30," + (0.05 + rnd() * 0.16) + ")";
      x.beginPath(); x.ellipse(rnd() * w, rnd() * h, 4 + rnd() * 26, 2 + rnd() * 9, rnd() * 3, 0, 7); x.fill();
    }
    for (let i = 0; i < (mini ? 225 : 500); i++) { x.fillStyle = rnd() > 0.5 ? "rgba(255,220,150,.13)" : "rgba(30,18,6,.16)";
      x.fillRect(rnd() * w, rnd() * h, 1.6, 1.6); }
    x.strokeStyle = "rgba(46,30,10,.55)"; x.lineWidth = 3;
    [52, 92, 164, 204].forEach(y => { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); });
    x.strokeStyle = "rgba(255,222,160,.4)"; x.lineWidth = 1.4;
    [56, 96, 168, 208].forEach(y => { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); });
    for (let i = 0; i < 16; i++) { /* hoa van thoi khac quanh bung lu */
      const cx = (i + 0.5) * w / 16, cy = 128;
      x.save(); x.translate(cx, cy); x.rotate(Math.PI / 4);
      x.strokeStyle = "rgba(43,27,8,.7)"; x.lineWidth = 3.4; x.strokeRect(-13, -13, 26, 26);
      x.strokeStyle = "rgba(255,222,160,.45)"; x.lineWidth = 1.4; x.strokeRect(-8, -8, 16, 16);
      x.restore();
      x.fillStyle = "rgba(43,27,8,.65)"; x.beginPath(); x.arc(cx, cy, 3.4, 0, 7); x.fill();
    }
  });
  bronzeTex.wrapS = THREE.RepeatWrapping; bronzeTex.repeat.set(2, 1);
  const bronzeMat = new THREE.MeshStandardMaterial({ map: bronzeTex, bumpMap: bronzeTex,
    bumpScale: 0.015, metalness: 0.86, roughness: 0.44 });
  const bronzeDark = new THREE.MeshStandardMaterial({ color: 0x5e421f, metalness: 0.88, roughness: 0.5 });
  const bowlProfile = [[0.001, 0.045], [0.15, 0.045], [0.23, 0.055], [0.25, 0.09],
    [0.33, 0.13], [0.395, 0.21], [0.41, 0.29], [0.385, 0.355], [0.335, 0.39],
    [0.33, 0.42], [0.385, 0.455], [0.40, 0.475], [0.375, 0.49], [0.34, 0.475],
    [0.325, 0.44], [0.32, 0.41]].map(p => new THREE.Vector2(p[0], p[1]));
  bowlG.add(shadowed(new THREE.Mesh(
    new THREE.LatheGeometry(bowlProfile, mini ? 36 : 36), bronzeMat)));
  [[0.355, 0.392], [0.145, 0.352]].forEach(([y, r]) => { /* dai dong noi */
    const band = shadowed(new THREE.Mesh(new THREE.TorusGeometry(r, 0.013, 6, mini ? 28 : 40), bronzeDark));
    band.rotation.x = Math.PI / 2; band.position.y = y; bowlG.add(band);
  });
  const footRing = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.02, 6, mini ? 28 : 28), bronzeDark));
  footRing.rotation.x = Math.PI / 2; footRing.position.y = 0.06; bowlG.add(footRing);
  for (let i = 0; i < 3; i++) { /* ba chan lu */
    const a = Math.PI / 2 + i * Math.PI * 2 / 3;
    const foot = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.058, mini ? 10 : 12, mini ? 8 : 9), bronzeDark));
    foot.scale.set(1, 0.72, 1.25);
    foot.position.set(Math.cos(a) * 0.21, 0.032, Math.sin(a) * 0.21);
    foot.rotation.y = -a; bowlG.add(foot);
  }
  [-1, 1].forEach(side => { /* hai quai lu */
    const handle = shadowed(new THREE.Mesh(
      new THREE.TorusGeometry(0.115, 0.021, mini ? 6 : 8, mini ? 20 : 24, Math.PI), bronzeMat));
    handle.position.set(side * 0.40, 0.39, 0);
    handle.rotation.z = side > 0 ? -Math.PI / 2 : Math.PI / 2;
    handle.rotation.y = side * 0.18; bowlG.add(handle);
    [-0.115, 0.115].forEach(dy => {
      const lug = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.03, mini ? 8 : 10, mini ? 6 : 8), bronzeDark));
      lug.position.set(side * 0.40, 0.39 + dy, 0); bowlG.add(lug);
    });
  });
  { /* dinh dong quanh bung: 18 dinh gop 1 InstancedMesh (18 -> 1 draw call) */
    const studs = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.016, mini ? 6 : 8, mini ? 5 : 6), gold, 18);
    const sm = new THREE.Matrix4();
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * Math.PI * 2;
      sm.setPosition(Math.cos(a) * 0.412, 0.25, Math.sin(a) * 0.412);
      studs.setMatrixAt(i, sm);
    }
    bowlG.add(studs);
  }
  const luMedTex = canvasTex(bowlHidden ? 64 : mini ? 128 : 384, bowlHidden ? 64 : mini ? 128 : 384, (x) => { if (bowlHidden) return; x.scale(mini ? .5 : 1.5, mini ? .5 : 1.5);
    x.beginPath(); x.arc(128, 128, 120, 0, 7); x.fillStyle = "#6e2418"; x.fill();
    x.lineWidth = 8; x.strokeStyle = "#d9a94f"; x.stroke();
    x.fillStyle = "#f7e8c9"; x.font = "128px Georgia,serif";
    x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("福", 128, 136);
  });
  const luMed = new THREE.Mesh(new THREE.CircleGeometry(0.082, mini ? 24 : 20),
    new THREE.MeshStandardMaterial({ map: luMedTex, transparent: true, roughness: 0.5, metalness: 0.25 }));
  luMed.position.set(0, 0.25, 0.416); bowlG.add(luMed);
  const ashTex = canvasTex(bowlHidden ? 64 : mini ? 128 : 384, bowlHidden ? 64 : mini ? 128 : 384, (x, w, h) => { if (bowlHidden) return; x.scale(mini ? .5 : 1.5, mini ? .5 : 1.5); w = 256; h = 256;
    x.fillStyle = "#b3a58c"; x.fillRect(0, 0, w, h);
    for (let i = 0, n = mini ? 600 : 1350; i < n; i++) {
      x.fillStyle = rnd() > 0.55 ? "rgba(240,232,214,.5)" : "rgba(90,78,58,.4)";
      x.fillRect(rnd() * w, rnd() * h, 2, 2);
    }
    const g = x.createRadialGradient(128, 128, 6, 128, 128, 90);
    g.addColorStop(0, "rgba(70,58,40,.55)"); g.addColorStop(1, "rgba(70,58,40,0)");
    x.fillStyle = g; x.fillRect(0, 0, w, h);
  });
  const ash = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.32, mini ? 20 : 20, mini ? 10 : 10),
    new THREE.MeshStandardMaterial({ map: ashTex, roughness: 1 })));
  ash.scale.y = 0.30; ash.position.y = 0.405; bowlG.add(ash);
  const tapRing = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.018, 6, mini ? 28 : 28),
    new THREE.MeshBasicMaterial({ color: 0xd9a94f, transparent: true, opacity: 0.8 }));
  tapRing.rotation.x = Math.PI / 2; tapRing.position.set(0, 0.04, bowlG.position.z); if (!bowlHidden) root.add(tapRing);
  const emberLight = bowlHidden ? { intensity: 0 } : new THREE.PointLight(0xff6a2a, 0, 3.2, 2);
  if (!bowlHidden) { emberLight.position.set(0, 1.35, bowlG.position.z); root.add(emberLight); }
  const emberMats = [];
  let litCount = mini ? 3 : 0, smokeAmt = mini ? 1 : 0;
  addEventListener("dhtl-incense", ev => { if ((isBurner || isAltar || mini) && ev.detail) {
    litCount = Math.max(0, Math.min(3, ev.detail.count | 0)); kick(); } });
  /* cay nhang that: chan tre son do, dai vang, than huong nau den phu bot,
     dau tro xam, than hong phat sang; pivot o diem cam vao tro */
  const powderTex = canvasTex(bowlHidden ? 64 : mini ? 64 : 96, bowlHidden ? 64 : mini ? 128 : 192, (x, w, h) => { if (bowlHidden) return;
    x.fillStyle = "#3b2517"; x.fillRect(0, 0, w, h);
    for (let i = 0, n = mini ? 400 : 900; i < n; i++) {
      x.fillStyle = rnd() > 0.5 ? "rgba(122,84,48,.55)" : "rgba(16,8,3,.6)";
      x.fillRect(rnd() * w, rnd() * h, 1.8, 3.2);
    }
  });
  powderTex.wrapS = powderTex.wrapT = THREE.RepeatWrapping; powderTex.repeat.set(2, 3);
  const glowTex2 = canvasTex(bowlHidden ? 64 : mini ? 64 : 96, bowlHidden ? 64 : mini ? 64 : 96, (x) => { if (bowlHidden) return; x.scale(mini ? .5 : .75, mini ? .5 : .75);
    const g = x.createRadialGradient(64, 64, 2, 64, 64, 64);
    g.addColorStop(0, "rgba(255,150,60,.95)"); g.addColorStop(0.35, "rgba(255,90,25,.45)");
    g.addColorStop(1, "rgba(255,90,25,0)"); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  }, 1);
  glowTex2.generateMipmaps = false; glowTex2.minFilter = THREE.LinearFilter;
  const stickSpots = [
    { x: -0.078, z: 0.022, tz: 0.075, tx: -0.045, len: 0.70 },
    { x: 0, z: -0.038, tz: -0.018, tx: 0.035, len: 0.77 },
    { x: 0.078, z: 0.022, tz: -0.075, tx: -0.045, len: 0.70 }];
  const incFootGeo = new THREE.CylinderGeometry(0.0095, 0.0105, 0.30, mini ? 6 : 8);
  const incFootMat = new THREE.MeshStandardMaterial({ color: 0xb03a24, roughness: 0.5 });
  const incCollarGeo = new THREE.CylinderGeometry(0.0135, 0.0135, 0.02, mini ? 6 : 9);
  const incBodyMat = new THREE.MeshStandardMaterial({ map: powderTex, roughness: 0.96 });
  const incBodyGeo = {};
  const incAshGeo = new THREE.CylinderGeometry(0.0125, 0.0135, 0.05, mini ? 6 : 9);
  const incAshMat = new THREE.MeshStandardMaterial({ color: 0x9a8f7d, roughness: 1 });
  const incEmberGeo = new THREE.SphereGeometry(0.0165, mini ? 6 : 10, mini ? 5 : 8);
  const incenseSticks = stickSpots.map((spot, ii) => {
    const g = new THREE.Group();
    g.position.set(spot.x, 0.47, spot.z);
    g.rotation.set(spot.tx, 0, spot.tz);
    const foot = shadowed(new THREE.Mesh(incFootGeo, incFootMat));
    foot.position.y = 0.05; g.add(foot);
    const collar = new THREE.Mesh(incCollarGeo, gold);
    collar.position.y = 0.205; g.add(collar);
    const bodyH = spot.len - 0.30;
    if (!incBodyGeo[bodyH]) incBodyGeo[bodyH] =
      new THREE.CylinderGeometry(0.0135, 0.0175, bodyH, mini ? 6 : 9);
    const body = shadowed(new THREE.Mesh(incBodyGeo[bodyH], incBodyMat));
    body.position.y = 0.20 + bodyH / 2; g.add(body);
    const ashTip = new THREE.Mesh(incAshGeo, incAshMat);
    ashTip.position.y = spot.len - 0.04; g.add(ashTip);
    const emberMat = new THREE.MeshStandardMaterial({ color: 0x8a5a3a,
      emissive: 0xff4a12, emissiveIntensity: 0.04 });
    emberMats.push(emberMat);
    const ember = new THREE.Mesh(incEmberGeo, emberMat);
    ember.scale.y = 0.78; ember.position.y = spot.len - 0.008; g.add(ember);
    const glowSp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex2,
      transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    glowSp.scale.set(0.17, 0.17, 1); glowSp.position.y = spot.len; g.add(glowSp);
    g.visible = mini; bowlG.add(g);
    return { g, spot, emberMat, glowSp, state: mini ? 2 : 0, t: 0, plantT: 9, smoke: mini ? 1 : 0,
      tip: new THREE.Vector3(spot.x * bowlG.scale.x, (0.47 + spot.len) * bowlG.scale.x, bowlG.position.z + spot.z * bowlG.scale.x) };
  });
  /* vong tro khi cay nhang cam xuong. CAM sprite khoi/bui trang: 30 sprite
     opacity .85 scale lon bay len mieng ong chong thanh cuc sang trang che
     que (thay phe 11:34, 12:21 ba lan) - da xoa han khoi ma moi duong. */
  const ashRipple = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.006, 6, mini ? 24 : 28),
    new THREE.MeshBasicMaterial({ color: 0xe8dcc2, transparent: true, opacity: 0, depthWrite: false }));
  ashRipple.rotation.x = Math.PI / 2; ashRipple.visible = false; if (!bowlHidden) root.add(ashRipple);
  let rippleT = 9;
  function puffAsh(spot) {
    ashRipple.position.set(spot.x * bowlG.scale.x, 0.525 * bowlG.scale.x, bowlG.position.z + spot.z * bowlG.scale.x);
    ashRipple.visible = true; rippleT = 0;
  }

  /* mot ban tho lien mach (thay phe 10:46): ong tren lu duoi cung mot canh */
  if (isTube && !isAltar) { bowlG.visible = false; }
  if (isBurner) { tubeG.visible = false; heroG.visible = false; fallG.visible = false; }

  /* ---- binh hoa dao phai ---- */
  const vaseG = new THREE.Group(); vaseG.position.set(isAltar ? 1.62 : 1.5, 0, isAltar ? -0.15 : 0.8); if (isAltar) vaseG.scale.setScalar(0.92); root.add(vaseG);
  const vaseProfile = [[0.001, 0], [0.19, 0], [0.26, 0.1], [0.27, 0.34], [0.15, 0.58], [0.13, 0.72], [0.17, 0.78]]
    .map(p => new THREE.Vector2(p[0], p[1]));
  vaseG.add(shadowed(new THREE.Mesh(new THREE.LatheGeometry(vaseProfile, mini ? 24 : 24),
    physMat({ color: 0x9db8a4, roughness: 0.18, clearcoat: 0.9, clearcoatRoughness: 0.15 }))));
  const branchMat = new THREE.MeshStandardMaterial({ color: 0x4a2f1c, roughness: 0.95 });
  const blossomMat = new THREE.MeshStandardMaterial({ color: 0xf2b8c6, roughness: 0.7,
    emissive: 0x90384e, emissiveIntensity: 0.18 });
  const blossomXf = [];
  for (let b = 0; b < 3; b++) {
    const pts = []; let px = 0, py = 0.72, pz = 0;
    const dir = (b - 1) * 0.55;
    for (let k = 0; k < 5; k++) { pts.push(new THREE.Vector3(px, py, pz)); px += dir * 0.16 + (rnd() - .5) * .08; py += 0.24; pz += (rnd() - .5) * .1; }
    const curve = new THREE.CatmullRomCurve3(pts);
    vaseG.add(shadowed(new THREE.Mesh(new THREE.TubeGeometry(curve, mini ? 8 : 14, 0.02, mini ? 5 : 5), branchMat)));
    for (let k = 0, nb = mini ? 5 : 9; k < nb; k++) {
      const p = curve.getPoint(0.35 + rnd() * 0.65);
      const br = 0.045 + rnd() * 0.03;
      blossomXf.push([p.x + (rnd() - .5) * .14, p.y + (rnd() - .5) * .1,
        p.z + (rnd() - .5) * .14, br]);
    }
  }
  const blossoms = new THREE.InstancedMesh(
    new THREE.SphereGeometry(1, mini ? 8 : 8, mini ? 6 : 6), blossomMat, blossomXf.length);
  { const bm = new THREE.Matrix4(), bq = new THREE.Quaternion(),
      bv = new THREE.Vector3(), bs = new THREE.Vector3();
    blossomXf.forEach(([bx, by, bz, br], i) => {
      bv.set(bx, by, bz); bs.set(br, br * 0.75, br);
      bm.compose(bv, bq, bs); blossoms.setMatrixAt(i, bm); }); }
  vaseG.add(blossoms);

  /* ---- bui vang ---- */
  const dustN = mini ? 60 : 190, dustPos = new Float32Array(dustN * 3);
  for (let i = 0; i < dustN; i++) {
    dustPos[i * 3] = (rnd() - .5) * 6.4; dustPos[i * 3 + 1] = rnd() * 3.6;
    dustPos[i * 3 + 2] = (rnd() - .5) * 3.4;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
    color: 0xe8c47e, size: 0.026, sizeAttenuation: true, transparent: true, opacity: 0.38,
    blending: THREE.AdditiveBlending, depthWrite: false }));
  if (mini) dustGeo.setDrawRange(0, 60);
  root.add(dust);

  /* ---- tuong tac / trang thai ---- */
  let shake = 0, shakeTarget = 0, px = 0, py = 0, tx = 0, ty = 0, dragVel = 0, dragging = false, dragX = 0, dragMoved = 0, dragId = null, dragT = 0;
  const wrap = document.getElementById("xamTubeWrap");
  const fallEl = document.getElementById("xamFall");
  const syncShake = () => {
    shakeTarget = wrap.classList.contains("shaking") ? 1 : 0;
    if (shakeTarget) { fallT = -1; fallG.visible = false; } kick();
  };
  if (wrap) { shakeTarget = wrap.classList.contains("shaking") ? 1 : 0;
    if (shakeTarget) { fallT = -1; fallG.visible = false; }
    new MutationObserver(syncShake).observe(wrap, { attributes: true, attributeFilter: ["class"] }); }
  const syncFall = () => {
    if (!isBurner && fallEl.classList.contains("drop") && fallT < 0) { fallT = 0; fallG.visible = true; kick(); }
  };
  if (fallEl) { if (!isBurner && fallEl.classList.contains("drop") && fallT < 0) { fallT = 0; fallG.visible = true; }
    new MutationObserver(syncFall).observe(fallEl, { attributes: true, attributeFilter: ["class"] }); }
  let cvRect = null;
  const refreshRect = () => { cvRect = cv.getBoundingClientRect(); };
  cv.addEventListener("pointerenter", refreshRect, { passive: true });
  addEventListener("resize", () => { cvRect = null; }, { passive: true });
  addEventListener("scroll", () => { cvRect = null; }, { passive: true });
  cv.addEventListener("pointermove", ev => {
    if (!cvRect) refreshRect();
    const r = cvRect;
    if (!dragging) { if (performance.now() > awakeUntil) kick(1500); /*tbtSau1338*/
      tx = Math.max(-1, Math.min(1, ((ev.clientX - r.left) / r.width - 0.5) * 2));
      ty = Math.max(-1, Math.min(1, ((ev.clientY - r.top) / r.height - 0.5) * 2));
    }
    if (dragging && ev.pointerId === dragId && !reduced) { const dx = ev.clientX - dragX; dragX = ev.clientX;
      dragMoved += Math.abs(dx); dragT = ev.timeStamp;
      dragVel = dragVel * 0.55 + Math.max(-6, Math.min(6, dx * 0.045)) * 0.45; }
  }, { passive: true });
  let tiltAsked = false;
  cv.addEventListener("pointerdown", ev => { if (dragging) return;
    dragging = true; dragId = ev.pointerId; dragX = ev.clientX; dragMoved = 0; dragVel = 0; dragT = ev.timeStamp;
    try { cv.setPointerCapture(ev.pointerId); } catch (e) {}
    if (!tiltAsked && !reduced && window.DeviceOrientationEvent &&
        typeof DeviceOrientationEvent.requestPermission === "function") {
      tiltAsked = true;
      DeviceOrientationEvent.requestPermission().catch(() => {});
    } }, { passive: true });
  ["pointerleave","pointerup","pointercancel"].forEach(t=>cv.addEventListener(t,ev=>{
    if (dragging && ev.pointerId !== dragId) return;
    if (t === "pointerup" && dragging && dragMoved < 6 && !reduced) dragVel += 1.6;
    else if (dragging && (t === "pointercancel" || ev.timeStamp - dragT > 90)) dragVel = 0;
    dragging = false; dragId = null; tx=0; ty=0;
  }, { passive: true }));
  let lastOrient=0;
  if(!reduced) addEventListener("deviceorientation",ev=>{const now=performance.now();
    if(now-lastOrient<50)return; lastOrient=now;
    if(ev.gamma!=null&&ev.beta!=null&&visible&&!document.hidden&&!dragging){
    const dz=v=>Math.abs(v)<0.05?0:v;
    tx=dz(Math.max(-1,Math.min(1,ev.gamma/28)));ty=dz(Math.max(-1,Math.min(1,(ev.beta-45)/35)));}},{passive:true});

  /* xamMobile1632: dien thoai cam ung man nho cap DPR 1.5 ngay tu dau, giam giat + nhe may */
  const quality={dpr:Math.min(devicePixelRatio||1,mini?1:isBurner?1.25:isAltar?3:1.5) /*banTho3DNet2228: DPR that tran 3 cho ban tho*/,frames:0,slow:0,fast:0,level:0};
  let lastRW = 0, lastRH = 0, lastRD = 0;
  function resize() {
    const w = cv.clientWidth || 360, h = cv.clientHeight || 340;
    const dpr = Math.min(devicePixelRatio || 1, quality.dpr);
    if (w === lastRW && dpr === lastRD && Math.abs(h - lastRH) < 56) return; /* xamGiat1920: thanh trinh duyet an/hien khong ve lai canh */ /* xamMobile1632: chrome an/hien lech vai px khong ve lai canh */
    lastRW = w; lastRH = h; lastRD = dpr;
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    cv.dataset.renderDpr = String(dpr); cv.dataset.renderW = String(cv.width); cv.dataset.renderH = String(cv.height); /*banTho3DNet2228*/
    camera.aspect = w / h;
    /* Khung doc dien thoai: camera lui du xa de tron ong + hai den long
       (nua be ngang can thay ~2.75) va ban tho, khong cat hai ben.
       19/12 loi tran man hinh: aspect nho lam canh nho/trong. */
    camera.position.z = isBurner
      ? Math.max(4.4, Math.min(7.2, 7.4 / camera.aspect))
      : camera.aspect >= 1.04 ? (isAltar ? 8.9 : 7.9)
      : Math.max(isAltar ? 8.9 : 7.9, Math.min(12.2, (isAltar ? 8.15 : 8.22) / camera.aspect)); /*banThoMatDinh0444: lui camera du thay tron dinh vong moi ti le, DPR net giu nguyen*/
    camera.updateProjectionMatrix();
    if (reduced) renderer.render(scene, camera);
  }
  resize(); let rzT=0; addEventListener("resize", () => { clearTimeout(rzT); rzT=setTimeout(resize,150); });
  if (window.ResizeObserver) new ResizeObserver(()=>{clearTimeout(rzT);rzT=setTimeout(resize,180);}).observe(cv); /* xamGiat1920 */
  setTimeout(resize, 350);
  const dprCap=quality.dpr;const applyQuality=()=>{quality.dpr=(isAltar?[dprCap,Math.min(2,dprCap),1.5]:[dprCap,Math.max(1,dprCap*0.8),1])[quality.level];/*banTho3DNet2228*/const shSz=(mini?[384,320,256]:[1024,768,512])[quality.level]; /*tbtTiep1343*/ /*tbtSau1338*/ /*tbt1325*/key.shadow.mapSize.set(shSz,shSz);if(key.shadow.map){key.shadow.map.dispose();key.shadow.map=null;}resize();};

  let visible = true, rafOn = false, frameNo = 0, awakeUntil = 0;
  const clock = new THREE.Clock();
  /*tbtSau1338: canh cho KHONG ve vo han nua (goc TBT 30s: moi khung tren
    GPU yeu la mot tac vu dai, 12fps van cong don). Ve trong cua so thuc
    (mo trang/cham/thap nhang/lac/que bay) roi dung han; khoi CSS + glow
    van dong bang compositor. Cham bat ky dau cung danh thuc lai.*/
  function kick(ms) { awakeUntil = Math.max(awakeUntil, performance.now() + (ms || 4000));
    if (!rafOn && visible && !document.hidden && !ctxLost) { rafOn = true; clock.getDelta(); requestAnimationFrame(frame); } }
  addEventListener("pointerdown", () => kick(3500), { passive: true });
  addEventListener("keydown", () => kick(3000), { passive: true });
  new IntersectionObserver(en => { visible = en[0].isIntersecting && en[0].intersectionRatio >= 0.02; if (visible) kick(450); /*tbtTiep1343: vai khung dau roi ngu*/ /*tbtSau1338*/ }, { threshold: [0, 0.02] }).observe(cv);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) kick(450); }); /*tbtTiep1343*/ /*tbtSau1338*/

  const easeOut = k => { const q = 1 - k; return 1 - q * q * q; };
  const lerpN = (a, b, k) => a + (b - a) * k;
  const segN = (u, a, b) => easeOut(Math.max(0, Math.min(1, (u - a) / (b - a))));
  const incenseBusy = () => { for (let i = 0; i < incenseSticks.length; i++) {
    const st = incenseSticks[i];
    if (st.state === 1 || (st.state === 2 && st.plantT < 0.6)) return true; }
    return false; };
  let lastDraw = 0;
  function frame(ts) {
    rafOn = false;
    const idleScene = !shakeTarget && shake <= 0.02 && !dragging &&
      !(heroT >= 0 && heroT <= 1) && !(fallT >= 0 && fallT <= 1) &&
      !incenseBusy();
    if (!reduced && ts && ts - lastDraw < ((mini || quality.level === 2 || idleScene) ? 125 : 15) /*tbtSau1338: cho 8fps trong cua so thuc, het cua so dung han; lac/cham 60fps*/ /* perfGiat1648: idle 24fps->32fps het khuc xoay ong */) { rafOn = true; requestAnimationFrame(frame); return; }
    lastDraw = ts || 0;
    if (!visible || document.hidden || ctxLost) return;
    const dt=Math.min(clock.getDelta(),0.1) /*tbt1325*/, t = clock.elapsedTime;
    if(!reduced&&dt>0){quality.frames++; if(dt>((mini||quality.level===2||idleScene)?0.17:0.027)) /*tbtSau1338*/{quality.slow++;quality.fast=Math.max(0,quality.fast-120);} else {quality.slow=Math.max(0,quality.slow-2);quality.fast++;}
      if(quality.frames>140&&quality.slow>55&&quality.level<2){quality.level++;quality.frames=0;quality.slow=0;quality.fast=0;applyQuality();}
      else if(quality.level>0&&quality.fast>1500){quality.level--;quality.frames=0;quality.slow=0;quality.fast=0;applyQuality();}}
    { const shT = reduced?shakeTarget*0.12:shakeTarget; if (Math.abs(shT-shake)>0.0001) shake += (shT-shake)*(1-Math.exp(-dt*7)); else shake = shT; }
    if(reduced){px=0;py=0;} else if (Math.abs(tx-px)>0.0001||Math.abs(ty-py)>0.0001){ const pk=1-Math.exp(-dt*3); px += (tx-px)*pk; py += (ty-py)*pk; } else { px=tx; py=ty; }
    const sway = reduced ? 0 : Math.sin(t * 0.55) * 0.035;
    root.rotation.y = sway + px * 0.14;
    root.rotation.x = py * 0.045;
    if (!reduced) { tubeG.rotation.y += dt * ((0.42 + shake * 2.6) * (quality.level ? 0.65 : 1) + dragVel); if (!dragging && dragVel) { dragVel *= Math.exp(-dt * 1.8); if (Math.abs(dragVel)<0.0001) dragVel=0; } }
    if (shake > 0.001) { tubeG.rotation.z = shake * Math.sin(t * 42) * 0.085;
      tubeG.rotation.x = shake * Math.cos(t * 37) * 0.05; } else { tubeG.rotation.z = 0; tubeG.rotation.x = 0; }
    tubeG.position.y = 0.045 + (shake > 0.001 ? shake * Math.abs(Math.sin(t * 26)) * 0.09 : 0) + (reduced?0:Math.sin(t*1.15)*0.012);
    if(!reduced){tubeG.rotation.z+=Math.sin(t*0.9)*0.008;gate.rotation.z=Math.sin(t*0.22)*0.02;
      vaseG.rotation.z=Math.sin(t*0.8+1.3)*0.012;}
    frameNo++;
    if (!isBurner && (shake > 0.02 || shakeTarget)) layoutSticks(t, shake);
    else if (!isBurner && !reduced && frameNo % 24 === 0) layoutSticks(t*0.02, 0.15);
    const decoTick = reduced || frameNo % 2 === 0 || !(mini || idleScene);
    for (let li = 0; li < lanterns.length; li++) { const L = lanterns[li];
      if (!decoTick) break;
      L.g.rotation.z = reduced ? 0 : Math.sin(t * 0.8 + L.ph) * 0.045;
      L.g.rotation.x = reduced ? 0 : Math.cos(t * 0.63 + L.ph) * 0.03;
      if (!mini) L.pl.intensity = reduced?9:9 + Math.sin(t * 3.1 + L.ph * 3) * 1.1 + Math.sin(t * 5.3 + L.ph) * 0.5;
    }
    { const smT = litCount/3; if (Math.abs(smT-smokeAmt)>0.0001) smokeAmt += (smT-smokeAmt)*(1-Math.exp(-dt*1.6)); else smokeAmt = smT; }
    /* nhang bay vao cam xuong tro: bay vong cung -> cam dip -> nay rung tat dan */
    for (let ii = 0; ii < incenseSticks.length; ii++) { const st = incenseSticks[ii];
      const should = ii < litCount;
      if (should && st.state === 0) {
        st.g.visible = true;
        if (reduced || mini) { st.state = 2; st.plantT = 9; st.smoke = 1;
          st.g.position.set(st.spot.x, 0.47, st.spot.z);
          st.g.rotation.set(st.spot.tx, 0, st.spot.tz); }
        else { st.state = 1; st.t = 0; }
      }
      if (!should && st.state !== 0) { st.state = 0; st.smoke = 0; st.settled = false; st.g.visible = false; }
      if (st.state === 1) {
        st.t += dt / 0.95;
        const u = Math.min(1, st.t), eo = easeOut;
        if (u < 0.72) { const k = eo(u / 0.72);
          st.g.position.set(st.spot.x + (1 - k) * 0.85,
            0.47 + (1 - k) * 1.02 + Math.sin(k * Math.PI) * 0.20,
            st.spot.z + (1 - k) * 0.55);
          st.g.rotation.set(st.spot.tx + (1 - k) * 0.55, 0, st.spot.tz - (1 - k) * 1.05);
        } else { const k = (u - 0.72) / 0.28;
          st.g.position.set(st.spot.x, 0.47 + (1 - k) * 0.16 - Math.sin(k * Math.PI) * 0.035, st.spot.z);
          st.g.rotation.set(st.spot.tx, 0, st.spot.tz + Math.sin(k * 16) * (1 - k) * 0.055);
        }
        if (u >= 1) { st.state = 2; st.plantT = 0;
          st.g.position.set(st.spot.x, 0.47, st.spot.z); puffAsh(st.spot); }
      }
      if (st.state === 2) {
        st.plantT += dt;
        st.smoke = Math.min(1, st.smoke + dt * 0.55);
        if (!st.settled) { const wob = (reduced || st.plantT > 2) ? 0 : Math.exp(-st.plantT * 3.2) * Math.sin(st.plantT * 13 + ii * 2) * 0.035;
          st.g.rotation.set(st.spot.tx + wob * 0.6, 0, st.spot.tz + wob);
          if ((reduced || st.plantT > 2) && st.smoke >= 1) st.settled = true; }
      }
      const on = st.state === 2;
      const flare = on && st.plantT < 0.5 ? (0.5 - st.plantT) * 2.4 : 0;
      if (on && decoTick) { st.emberMat.emissiveIntensity = reduced ? 1.9
          : 1.9 + Math.sin(t * 3.4 + ii * 2.1) * 0.4 + flare;
        st.glowSp.material.opacity = reduced ? 0.55
          : 0.5 + Math.sin(t * 4.2 + ii * 1.7) * 0.14 + flare * 0.3; }
      if (st.emberOn !== on) { st.emberOn = on;
        st.emberMat.color.setHex(on ? 0xff6a2a : 0x8a5a3a);
        if (!on) { st.emberMat.emissiveIntensity = 0.04; st.glowSp.material.opacity = 0; } }
    }
    if (rippleT < 1) { rippleT += dt / 0.7;
      const rk = Math.min(1, rippleT), rs = 1 + rk * 3.4;
      ashRipple.scale.set(rs, rs, 1);
      ashRipple.material.opacity = (1 - rk) * 0.65;
      ashRipple.visible = rk < 1; }
    tapRing.visible = (isBurner || isAltar) && litCount < 3;
    if (tapRing.visible && !reduced) { const tp = Math.sin(t * 2.6), pu = 1 + tp * 0.07;
      tapRing.scale.set(pu, pu, 1); tapRing.material.opacity = 0.55 + tp * 0.3; }
    emberLight.intensity = ((isTube && !isAltar) || smokeAmt < 0.001) ? 0 : smokeAmt * (reduced ? 2.2 : 2.2 + Math.sin(t * 3.4) * 0.5);
    dust.visible = quality.level < 2;
    { const dn = mini ? (quality.level ? 40 : 60) : (quality.level ? 90 : 190);
      if (dustGeo.drawRange.count !== dn) dustGeo.setDrawRange(0, dn); }
    if (dust.visible) { dust.rotation.y = reduced ? 0 : t * 0.016;
      if(!reduced&&decoTick){dust.material.opacity=0.34+Math.sin(t*2.1)*0.1;dust.material.size=0.026+Math.sin(t*1.7)*0.005;}
      dust.position.y = reduced ? 0 : Math.sin(t * 0.4) * 0.05; }
    if (fallT >= 0 && fallT <= 1) {
      fallT = Math.min(1, fallT + dt/1.05);
      const u = fallT, fq = 1 - u, ease = 1 - fq * fq * fq;
      const bounce = u>0.78 ? Math.abs(Math.sin((u-0.78)/0.22*Math.PI))*0.09*(1-u) : 0;
      fallG.position.set(0.15 - ease * 0.85, 2.6 - Math.pow(u,1.65) * 1.78 + bounce, 0.35 + ease * 0.55);
      fallG.rotation.set(ease * 1.25, 0.3, 0.25 + ease * 0.5);
      if (u >= 1) fallT = 2;
    }
    if (heroT >= 0) {
      if (heroT <= 1) heroT = Math.min(1.0001, heroT + dt / (reduced ? 4.2 : 5.2));
      const u = Math.min(heroT, 1);
      const lerp = lerpN;
      let hx, hy, hz, hs, hry, hrz;
      if (reduced) {
        const k1 = segN(u, 0, 0.18), k2 = segN(u, 0.8, 1);
        hx = lerp(lerp(0, 0, k1), 0, k2); hy = lerp(lerp(2.4, 1.52, k1), 2.05, k2);
        hz = lerp(lerp(0.3, 4.0, k1), -0.55, k2); hs = lerp(lerp(0.5, 1.0, k1), 0.06, k2);
        hry = lerp(0, -0.3, k2); hrz = lerp(0, -0.45, k2);
      } else {
        const k1 = segN(u, 0, 0.18), k2 = segN(u, 0.18, 0.34), k3 = segN(u, 0.82, 1);
        hx = lerp(lerp(lerp(0, 0.15, k1), 0, k2), 0, k3);
        hy = lerp(lerp(lerp(2.25, 3.05, k1), 1.52, k2), 2.05, k3) + (u > 0.34 && u < 0.82 ? Math.sin(t * 1.9) * 0.045 : 0);
        hz = lerp(lerp(lerp(0.25, 1.15, k1), 3.95, k2), -0.55, k3);
        hs = lerp(lerp(lerp(0.42, 0.72, k1), 0.92, k2), 0.06, k3);
        if (u > 0.34 && u < 0.82) hs += Math.exp(-(u-0.34)*9) * Math.sin((u-0.34)*46) * 0.018; /* lo xo tat dan khi que dung giua */
        hry = (1 - k2) * u * 14 + lerp(0, -0.3, k3);
        hrz = lerp(lerp(0.35, 0, k2), -0.45, k3) + (u < 0.18 ? Math.sin(u * 22) * 0.16 : 0) + (u > 0.34 && u < 0.82 ? Math.sin(t * 1.4) * 0.022 : 0);
      }
      heroG.position.set(hx, hy, hz); heroG.scale.setScalar(hs);
      heroG.rotation.set(0, hry, hrz);
      if (heroT > 1 && heroG.visible) { heroG.visible = false;
        if (heroFaceMat) { if (heroFaceMat.map) heroFaceMat.map.dispose();
          heroFaceMat.dispose(); heroFaceMat = null; } }
    }
    camera.position.x = px * 0.35;
    camera.position.y = (isBurner ? 1.62 : isAltar ? 2.42 : 2.35) - py * 0.22 + (reduced?0:Math.sin(t*0.5)*0.035);
    if (isBurner) camera.lookAt(0, 0.78, 1.3); else if (isAltar) camera.lookAt(0, 1.34, 0.25); /*banThoMatDinh0444*/ else camera.lookAt(0, 1.32, 0);
    if (!mini && (reduced || frameNo % ((shake > 0.02 || shakeTarget ||
      (heroT >= 0 && heroT <= 1) || (fallT >= 0 && fallT <= 1)) ? 2 : (quality.level === 2 || idleScene) ? 36 : 3 /*tbt1325*/) === 1))
      renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, camera);
    if (frameNo === 1 || frameNo % 90 === 0) fbSync(); /*raSoatNgoai1652: khung dau tien go trang thai cho ngay*/ /*ongLuonHien0724: canvas den thi an canvas, ong van hien*/
    const busy = shakeTarget || shake > 0.01 || dragging || Math.abs(dragVel) > 0.001 ||
      (heroT >= 0 && heroT <= 1) || (fallT >= 0 && fallT <= 1) || incenseBusy() ||
      Math.abs(litCount / 3 - smokeAmt) > 0.01 ||
      (!reduced && performance.now() < awakeUntil); /*tbtSau1338: het cua so thuc + canh yen = dung ve*/
    if (busy && visible && !document.hidden && !ctxLost) { rafOn = true; requestAnimationFrame(frame); }
  }
  kick(450); /*tbtTiep1343: mo trang ve vai khung dau roi ngu, cham danh thuc*/ /*tbtSau1338*/
  if (reduced) { renderer.render(scene, camera); fbSync(); } /*ongSang0721*/
}

const _cv = document.getElementById("xamCanvas");
if (_cv) { try { init(_cv, false); } catch(e){ _cv.classList.add("xam3d-fail"); document.body.classList.add("xam3d-fail"); document.body.classList.remove("xam3d-on"); _cv.style.opacity="0"; const _w=document.getElementById("xamTubeWrap"); if(_w)_w.style.display="flex"; } } /*senior1646 ongDuPhong0717*/
const _lu = document.getElementById("luCanvas");
if (_lu) init(_lu, false);
document.querySelectorAll("canvas.dh3d-mini").forEach(c => init(c, true));
