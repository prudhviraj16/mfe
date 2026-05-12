import * as i0 from '@angular/core';
import { Injectable, Component } from '@angular/core';

class SharedUiService {
    commonData = {
        language: 'Angular'
    };
    constructor() { }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "19.2.21", ngImport: i0, type: SharedUiService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "19.2.21", ngImport: i0, type: SharedUiService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "19.2.21", ngImport: i0, type: SharedUiService, decorators: [{
            type: Injectable,
            args: [{
                    providedIn: 'root'
                }]
        }], ctorParameters: () => [] });

class SharedUiComponent {
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "19.2.21", ngImport: i0, type: SharedUiComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "19.2.21", type: SharedUiComponent, isStandalone: true, selector: "lib-shared-ui", ngImport: i0, template: `
    <p>
      shared-ui works!
    </p>
  `, isInline: true, styles: [""] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "19.2.21", ngImport: i0, type: SharedUiComponent, decorators: [{
            type: Component,
            args: [{ selector: 'lib-shared-ui', imports: [], template: `
    <p>
      shared-ui works!
    </p>
  ` }]
        }] });

/*
 * Public API Surface of shared-ui
 */

/**
 * Generated bundle index. Do not edit.
 */

export { SharedUiComponent, SharedUiService };
//# sourceMappingURL=shared-ui.mjs.map
