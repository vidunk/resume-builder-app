import { NgTemplateOutlet } from '@angular/common';
import {
  afterNextRender, afterRenderEffect, Component, computed, DestroyRef, ElementRef, inject, signal, viewChild
} from '@angular/core';
import { DEFAULT_ORDER, SECTION_ORDERS } from '../../core/data/design-options';
import {
  A4_HEIGHT_PX, A4_WIDTH_PX, MIN_READABLE_FONT_PX, MM_TO_PX, PAGE_MARGIN_MM
} from '../../core/data/page-settings';
import { ResumeStateService } from '../../core/services/resume-state.service';
import { resumeBullets } from '../../core/utils/text';
import { PageMode } from '../../models/resume.model';

// On a big monitor the paper may be shown a bit larger than real size, to stay easy to read.
const MAX_FIT_ZOOM = 1.4;

interface FitInfo {
  pages: number;  // how many A4 pages the content needs
  scale: number;  // 1 = normal text size, 0.9 = shrunk to 90%
  fits: boolean;  // only meaningful in one-page mode
}

@Component({
  selector: 'app-resume-preview',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './resume-preview.component.html',
  styleUrl: './resume-preview.component.css'
})
export class ResumePreviewComponent {
  private state = inject(ResumeStateService);
  private destroyRef = inject(DestroyRef);
  private sheet = viewChild.required<ElementRef<HTMLElement>>('sheet');
  private scroller = viewChild.required<ElementRef<HTMLElement>>('scroller');

  protected data = this.state.resumeData;
  protected design = this.state.design;
  protected bulletsFor = resumeBullets;

  protected fit = signal<FitInfo>({ pages: 1, scale: 1, fits: true });

  // ---- Preview size ----
  // The paper is always laid out at real A4 size and then scaled with CSS, so the
  // preview matches the printed PDF exactly. "Fit" picks the scale that fills the pane.
  private roomForPaper = signal(0);
  protected sheetHeight = signal(A4_HEIGHT_PX);
  protected manualZoom = signal<number | null>(null); // null means "Fit"

  protected zoom = computed(() => {
    const manual = this.manualZoom();
    if (manual !== null) return manual;

    const room = this.roomForPaper();
    return room ? Math.min(MAX_FIT_ZOOM, Math.max(0.3, room / A4_WIDTH_PX)) : 1;
  });
  protected zoomLabel = computed(() => Math.round(this.zoom() * 100) + '%');
  protected frameWidth = computed(() => A4_WIDTH_PX * this.zoom());
  protected frameHeight = computed(() => this.sheetHeight() * this.zoom());

  protected marginMm = computed(() => PAGE_MARGIN_MM[this.design().pageMode]);

  // The order of sections changes per template (a developer wants projects early).
  protected sections = computed(() => SECTION_ORDERS[this.design().template] ?? DEFAULT_ORDER);

  protected contacts = computed(() => {
    const d = this.data();
    return [d.email, d.phone, d.location, d.linkedin, d.github, d.portfolio]
      .map((item) => item.trim())
      .filter(Boolean);
  });

  // The little message above the preview.
  protected status = computed(() => {
    const { pages, scale, fits } = this.fit();

    if (this.design().pageMode === 'one') {
      if (!fits) {
        return { ok: false, text: 'Too long for one page, even with smaller text. Trim some content or switch to 2 pages.' };
      }
      return {
        ok: true,
        text: scale < 1 ? `Fits on one page (text scaled to ${Math.round(scale * 100)}%).` : 'Fits on one page.'
      };
    }

    if (pages <= 1) return { ok: true, text: 'This fits on one page, so the 1-page option would also work.' };
    if (pages === 2) return { ok: true, text: 'Uses two pages.' };
    return { ok: false, text: `About ${pages} pages. Recruiters prefer one or two, so consider trimming.` };
  });

  constructor() {
    this.keepPaperFittingThePane();

    // After Angular has drawn the sheet, measure it. Reading data() and design() here
    // makes this re-run whenever the content or the design changes.
    afterRenderEffect(() => {
      const mode = this.design().pageMode;
      this.data();

      const result = this.measure(this.sheet().nativeElement, mode);

      // Update the message outside of the effect so Angular doesn't complain about loops.
      queueMicrotask(() => this.fit.set(result));
    });
  }

  /** Watches the right-hand pane and the paper, so the paper can be scaled to fit the width. */
  private keepPaperFittingThePane(): void {
    afterNextRender(() => {
      const scroller = this.scroller().nativeElement;
      const sheet = this.sheet().nativeElement;

      const update = () => {
        const css = getComputedStyle(scroller);
        const sidePadding = parseFloat(css.paddingLeft) + parseFloat(css.paddingRight);

        this.roomForPaper.set(scroller.clientWidth - sidePadding);
        this.sheetHeight.set(sheet.offsetHeight);
      };

      const observer = new ResizeObserver(update);
      observer.observe(scroller);
      observer.observe(sheet);
      this.destroyRef.onDestroy(() => observer.disconnect());
      update();
    });
  }

  protected setMode(mode: PageMode): void {
    this.state.pageMode.set(mode);
  }

  protected zoomBy(percentStep: number): void {
    const next = Math.round(this.zoom() * 100 + percentStep) / 100;
    this.manualZoom.set(Math.min(2, Math.max(0.4, next)));
  }

  protected fitToWidth(): void {
    this.manualZoom.set(null);
  }

  /**
   * Works out how tall the content is. In one-page mode it keeps shrinking the
   * text (a little at a time) until everything fits on a single A4 page.
   */
  private measure(sheet: HTMLElement, mode: PageMode): FitInfo {
    const marginPx = PAGE_MARGIN_MM[mode] * MM_TO_PX;
    // Space for content on one printed page. The extra 2px is a safety cushion.
    const roomPerPage = A4_HEIGHT_PX - 2 * marginPx - 2;

    // Let the sheet be exactly as tall as its content while we measure.
    sheet.style.setProperty('--sheet-min', '0px');
    sheet.style.setProperty('--fit', '1');

    const css = getComputedStyle(sheet);
    const padding = parseFloat(css.paddingTop) + parseFloat(css.paddingBottom);
    const contentHeight = () => sheet.scrollHeight - padding;

    let scale = 1;

    if (mode === 'one') {
      const lowestScale = MIN_READABLE_FONT_PX / this.design().fontSize;

      while (contentHeight() > roomPerPage && scale > lowestScale) {
        scale = Math.max(lowestScale, Math.round((scale - 0.02) * 100) / 100);
        sheet.style.setProperty('--fit', String(scale));
      }
    }

    const height = contentHeight();
    sheet.style.removeProperty('--sheet-min');

    return {
      pages: Math.max(1, Math.ceil(height / roomPerPage)),
      scale,
      fits: height <= roomPerPage
    };
  }
}
