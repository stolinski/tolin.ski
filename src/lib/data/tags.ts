import type { Post } from '$types/types';
import { get_all_posts } from './posts';

export function get_all_post_by_tag(tag: string): Post[] {
	const target = tag.toLowerCase();
	return get_all_posts().filter((post) => post.tags.some((item) => item.toLowerCase() === target));
}
