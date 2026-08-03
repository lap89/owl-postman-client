import { Injectable, computed, inject } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';

type ScreenType = 'mobile' | 'tablet' | 'desktop';

@Injectable({
    providedIn: 'root',
})
export class BreakpointApi {
    private breakpointObserver = inject(BreakpointObserver);

    private readonly mobileQuery = '(max-width: 767px)';
    private readonly tabletQuery = '(min-width: 768px) and (max-width: 1023px)';
    private readonly desktopQuery = '(min-width: 1024px)';

    private readonly state = toSignal(
        this.breakpointObserver
            .observe([this.mobileQuery, this.tabletQuery, this.desktopQuery])
            .pipe(
                map((result) => ({
                    mobile: result.breakpoints[this.mobileQuery] ?? false,
                    tablet: result.breakpoints[this.tabletQuery] ?? false,
                    desktop: result.breakpoints[this.desktopQuery] ?? false,
                })),
            ),
        {
            initialValue: {
                mobile: false,
                tablet: false,
                desktop: true,
            },
        },
    );

    readonly isMobile = computed(() => this.state().mobile);
    readonly isTablet = computed(() => this.state().tablet);
    readonly isDesktop = computed(() => this.state().desktop);

    readonly screen = computed<ScreenType>(() => {
        if (this.isMobile()) return 'mobile';
        if (this.isTablet()) return 'tablet';
        return 'desktop';
    });
}
