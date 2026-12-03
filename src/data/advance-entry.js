window.StudioEntries.log[13] = `
<article class="real-entry project-log-entry">
  <p class="project-log-kicker">PROGRAMMING DREAM · NOTE 14 · 2026 / 12 / 01</p>
  <div class="prototype-table-scroll" role="region" aria-label="Object and interaction design" tabindex="0">
    <table class="prototype-table">
      <thead><tr><th scope="col" style="width:16%">Object</th><th scope="col" style="width:23%">Historical Technology / Context</th><th scope="col" style="width:28%">World VFX</th><th scope="col" style="width:33%">Implementation Notes</th></tr></thead>
      <tbody>
        <tr><td><strong>Utah Teapot</strong></td><td>Parametric Surface / Surface Rendering / Computational Representation</td><td>Quantized shading → dithering → smooth shading with specular highlights (18-second loop)</td><td>Keep the shader sequence. Add level-of-detail (LOD) controls and a manual control for surface subdivision.</td></tr>
        <tr><td><strong>Cornell Box</strong></td><td>Radiosity / Diffuse Interreflection</td><td>Direct and indirect lighting change within the original test scene.</td><td>Use the Cornell Box Blueprint (boxBP).</td></tr>
        <tr><td><strong>Stanford Bunny</strong></td><td>Range Scanning / Surface Reconstruction</td><td>Particles gather into a wireframe, then form a solid surface with a scan glitch. The sequence repeats.</td><td>Keep the existing effect.</td></tr>
        <tr><td><strong>Suzanne</strong></td><td>Open-source Modeling / Shared Test Mesh / Surface Shading</td><td>RGB surface normals with a moving highlight alternate with a solid color and a Fresnel outline (8-second loop).</td><td>Keep the existing effect and expose one additional scalar parameter.</td></tr>
        <tr><td><strong>Spot the Cow</strong></td><td>Geometry Processing / Surface Parameterization</td><td>The cow morphs into a sphere and back, then cycles through a UV texture study and two mesh variants.</td><td>After the cow returns to its original shape, display a colored <strong>checkerboard texture</strong> to reveal the UV mapping. Restore the original texture, switch to <code>spot_control_mesh</code>, then to <code>spot_triangulated</code>, and repeat.</td></tr>
        <tr><td><strong>3DBenchy</strong></td><td>Additive Manufacturing / Geometric Calibration</td><td>An upward scan builds the hull. The model then disperses into particles, and the cycle repeats.</td><td>Reveal the model by height, then use Niagara to disperse it into particles.</td></tr>
      </tbody>
    </table>
  </div>
  <figure class="project-log-wide"><a href="./assets/working-log/note14/settings.webp" target="_blank" rel="noopener"><img src="./assets/working-log/note14/settings.webp" width="2048" height="1221" style="max-width:100%;height:auto" loading="lazy" alt="Programming Dream settings showing Xbox controls, keyboard and mouse bindings, and the object archive"></a></figure>
</article>`;
