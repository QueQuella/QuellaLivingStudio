window.StudioEntries.log[13] = `
<article class="real-entry project-log-entry">
  <p class="project-log-kicker">PROGRAMMING DREAM · NOTE 14 · 2026 / 12 / 01</p>
  <div class="prototype-table-scroll" role="region" aria-label="Object and interaction design" tabindex="0">
    <table class="prototype-table">
      <thead><tr><th scope="col" style="width:16%">Object</th><th scope="col" style="width:23%">Historical Technology / Context</th><th scope="col" style="width:28%">World VFX</th><th scope="col" style="width:33%">处理方式</th></tr></thead>
      <tbody>
        <tr><td><strong>Utah Teapot</strong></td><td>Parametric Surface / Surface Rendering / Computational Representation</td><td>Three Shader States: Quantized → Dithered → Smooth + Specular（18s Loop）</td><td>保留原 VFX，新增 LOD 与手动参数接口-调节曲面细分</td></tr>
        <tr><td><strong>Cornell Box</strong></td><td>Radiosity / Diffuse Interreflection</td><td>原始光照实验环境，直接光照与间接光照的动态变化</td><td>boxBP</td></tr>
        <tr><td><strong>Stanford Bunny</strong></td><td>Range Scanning / Surface Reconstruction</td><td>Particles Gathering → Wireframe → Solid + Scan Glitch → Loop</td><td>保留</td></tr>
        <tr><td><strong>Suzanne</strong></td><td>Open-source Modeling / Shared Test Mesh / Surface Shading</td><td>Normal RGB + Moving Highlight ↔ Solid Color + Fresnel Outline（8s Loop）</td><td>保留原 VFX，仅开放一个新增 Scalar Parameter</td></tr>
        <tr><td><strong>Spot the Cow</strong></td><td>Geometry Processing / Surface Parameterization</td><td>morph to sphere - reverse - UV mapping texture - shape shift 2 - loop</td><td>morph到sphere，再回到cow的shape；然后出现彩色网格<strong>Checkerboard Texture</strong> 的效果-UV mapping的，再回到正常贴图的cow；切换成spot_control_mesh的mesh,切换成spot_triangulated-loop</td></tr>
        <tr><td><strong>3DBenchy</strong></td><td>Additive Manufacturing / Geometric Calibration</td><td>scan up build - points NS disppate - loop</td><td>3Dheight扫描成型后变成粒子消散-loop</td></tr>
      </tbody>
    </table>
  </div>
  <figure class="project-log-wide"><a href="./assets/working-log/note14/settings.webp" target="_blank" rel="noopener"><img src="./assets/working-log/note14/settings.webp" width="2048" height="1221" style="max-width:100%;height:auto" loading="lazy" alt="Programming Dream settings showing Xbox controls, keyboard and mouse bindings, and the object archive"></a></figure>
</article>`;
