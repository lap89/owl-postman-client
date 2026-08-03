import { CreateStructuralRouteFn, StructuralRoute } from '@core/models/route.models';

const createStructuralRoute: CreateStructuralRouteFn = (
    prefix: string | null = '',
    suffix: string = '',
    child?: StructuralRoute,
    paramName: string = 'id',
): StructuralRoute => {
    return {
        prefix,
        suffix,

        get route() {
            const prefix: string = `${this.prefix ? `${this.prefix}/` : ''}`;
            const suffix: string = `${this.suffix ? `/${this.suffix}` : ''}`;
            const _route: string = `${prefix}:${paramName}${suffix}`;
            return child ? `${_route}/${child.route}` : _route;
        },

        construct(param: string, prefixUrl: string = '') {
            const _route: string = `${
                this.prefix ? `${this.prefix}/` : ''
            }${param}${this.suffix ? `/${this.suffix}` : ''}`;
            const currentUrl: string = `${prefixUrl ? `${prefixUrl}/` : ''}${_route}`;
            return child ? (_param: string) => child.construct(_param, currentUrl) : currentUrl;
        },
    };
};

export const DASHBOARD_RC = {
    root: 'dashboard',
    children: {
        event: 'event',
        setting: 'setting',
    },
};

export const USERS_RC = {
    root: 'users',
    children: {},
};

export const SETTINGS_RC = {
    root: 'settings',
    children: {
        base: 'base',
    },
};

export const ONBOARDING_RC = {
    root: 'onboarding',
    children: {
        category: 'choose-category',
        chooseFilter: 'choose-filter',
        updateProfile: 'update-profile',
    },
};

export const AUTHORIZED_RC = {
    root: '',
    children: {
        dashboard: DASHBOARD_RC,
        users: USERS_RC,
        // families: FAMILIES_RC,
        // therapists: THERAPISTS_RC,
        // locations: LOCATIONS_RC,
        // settings: SETTINGS_RC,
        // email: EMAIL_RC,
        // profile: PROFILE_RC,
        // notifications: NOTIFICATIONS_RC,
    },
    //   intakeSurvey: INTAKE_SURVEY_RC,
};

export const AUTH_RC = {
    root: 'auth',
    children: {
        signIn: 'sign-in',
    },
    //   tempRegistration: TEMP_REGISTRATION_RC,
};
