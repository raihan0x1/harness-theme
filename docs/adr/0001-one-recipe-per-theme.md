# One recipe per theme, compiled per harness

Themes multiply and each must land on several harnesses, so hand-porting makes both the work and the drift scale with themes × harnesses. Each theme is therefore defined once — semantic tokens, typography, and a motif specification — and a compiler emits one package per harness; artwork and behaviour that cannot be derived from the recipe stay per-harness.

**Considered Options**: hand-authoring every port; sharing only a palette file between otherwise independent ports.

**Consequences**: every harness needs a mapper, and a harness's limits become a mapper problem rather than a design problem. Adding a theme costs one recipe plus the per-harness artwork, not one port per harness.
