import { redirect } from '@sveltejs/kit';

export const prerender = false;

const LEGACY_DEMO_OVERRIDES: Record<string, string> = {
	'details/caret': 'details-caret',
	'details/details': 'details-details',
	'details/cssonly': 'details-CSSOnly',
	'details/exclusive': 'details-Exclusive',
	'details/viewtransitions': 'details-ViewTransitions',
	'details/waapi': 'details-WAAPI',
	'drawer/css': 'drawer-css',
	'drawer/html': 'drawer-html',
	'drawer/js': 'drawer-js',
	'drawer/dialogjs': 'drawer-js',
	'dialog/alert': 'dialog-Alert',
	'dialog/css': 'dialog-CSS',
	'dialog/dialog': 'dialog-Dialog',
	'dialog/modal': 'dialog-Modal',
	'dialog/viewtransitions': 'dialog-ViewTransitions',
	'dialog/waapi': 'dialog-WAAPI',
	'popover/action': 'popover-Action',
	'popover/anchor': 'popover-Anchor',
	'popover/basic': 'popover-Basic',
	'popover/compat': 'popover-Compat',
	'popover/viewtransitions': 'popover-ViewTransitions',
	'mobile_nav/cssonly': 'mobile_nav-CSSOnly',
	'mobile_nav/viewtransitions': 'mobile_nav-ViewTransitions',
	'mobile_nav/waapi': 'mobile_nav-WAAPI',
	'slide_show/slideshow': 'slide_show-SlideShow',
	'slide_show/swiper': 'slide_show-Swiper',
	'slide_show/swiperindicators': 'slide_show-SwiperIndicators',
	'tooltip/cssonly': 'tooltip-CSSOnly',
};

export const load = async function ({ params }) {
	const group = params.file_name.replaceAll('-', '_');
	const key = `${group.toLowerCase()}/${params.old_name.toLowerCase()}`;
	const target = LEGACY_DEMO_OVERRIDES[key] ?? `${group}-${params.old_name}`;
	redirect(301, `/demos/${target}`);
};
