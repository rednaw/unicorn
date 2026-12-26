import { asset } from '$app/paths';
import type { AssetPath } from '$app/types';
import { audioDrawingsFrom, audioIndexMapFrom } from './content-derive';
import type { Drawing } from './content-types';
export type { Atelier, Drawing, DrawingTrack, DrawingWithTrack } from './content-types';
export { DEFAULT_DRAWING_WIDTH, DRAWING_SLOT_PADDING_X } from './content-types';

type DrawingFile =
	Extract<AssetPath, `drawings/${string}.jpg`> extends `drawings/${infer F}` ? F : never;

const drawingPaths = (file: DrawingFile) => {
	const src = asset(`drawings/${file}`);
	return {
		src,
		thumb: src.replace(/\.[^.]+$/, '-thumb.webp')
	};
};

const atelier = {
	entryDrawingId: 'maskers',
	drawings: [
		{
			id: 'maskers',
			title: 'Maskers',
			year: '2023',
			medium: 'potlood op papier',
			...drawingPaths('image003.jpg'),
			srcWidth: 2956,
			srcHeight: 4398,
			rotation: -4,
			portrait: { x: 60, y: 80 },
			landscape: { x: 80, y: 40 },
			width: 360,
			track: {
				id: 'chopin-ballade-4',
				title: 'Ballade nr. 4 in f klein, op. 52',
				composer: 'Frédéric Chopin',
				src: asset('audio/chopin-ballade-opus-52-no-4.m4a')
			}
		},
		{
			id: 'buste-van-een-gevallen-keizer',
			title: 'Buste van een gevallen keizer',
			year: '2023',
			medium: 'potlood op papier',
			...drawingPaths('image002.jpg'),
			srcWidth: 3100,
			srcHeight: 4471,
			rotation: 3,
			portrait: { x: 564, y: 80 },
			landscape: { x: 878, y: 40 },
			width: 360,
			track: {
				id: 'beethoven-rondo-op51-1',
				title: 'Rondo in C majeur, op. 51 nr. 1',
				composer: 'Ludwig von Beethoven',
				src: asset('audio/beethoven-rondo-in-c-majeur-opus-51-no-1.m4a')
			}
		},
		{
			id: 'bela-bartok',
			title: 'Portret van Béla Bartok',
			year: '2023',
			medium: 'potlood op papier',
			...drawingPaths('image005.jpg'),
			srcWidth: 2885,
			srcHeight: 4413,
			rotation: -3,
			portrait: { x: 564, y: 800 },
			landscape: { x: 480, y: 560 },
			width: 360,
			track: {
				id: 'brahms-ballade-op118-3',
				title: 'Ballade in g klein, op. 118 nr. 3',
				composer: 'Johannes Brahms',
				src: asset('audio/brahms-ballade-opus-118-no-3-in-g-minor.m4a')
			}
		},
		{
			id: 'frederic-chopin',
			title: 'Portret van Frédéric Chopin',
			year: '2023',
			medium: 'potlood op papier',
			...drawingPaths('image006.jpg'),
			srcWidth: 3057,
			srcHeight: 4398,
			rotation: 4,
			portrait: { x: 1068, y: 80 },
			landscape: { x: 1760, y: 40 },
			width: 360,
			track: {
				id: 'chopin-mazurka-op50-2',
				title: 'Mazurka in As, op. 50 nr. 2',
				composer: 'Frédéric Chopin',
				src: asset('audio/chopin-mazurka-opus-50-no-2.m4a')
			}
		},
		{
			id: 'claudio-abbado',
			title: 'Portret van Claudio Abbado',
			year: '2023',
			medium: 'potlood op papier',
			...drawingPaths('image004.jpg'),
			srcWidth: 3057,
			srcHeight: 4441,
			rotation: 2,
			portrait: { x: 60, y: 800 },
			landscape: { x: 1288, y: 560 },
			width: 360,
			track: {
				id: 'brahms-intermezzo-op118-2',
				title: 'Intermezzo in A majeur, op. 118 nr. 2',
				composer: 'Johannes Brahms',
				src: asset('audio/brahms-intermezzo-opus-118-no-2-in-a-major.m4a')
			}
		},
		{
			id: 'uit-balans-getrokken',
			title: 'Uit balans getrokken',
			year: '2023',
			medium: 'potlood op papier',
			...drawingPaths('image001.jpg'),
			srcWidth: 2999,
			srcHeight: 4441,
			rotation: 8,
			portrait: { x: 564, y: 2240 },
			landscape: { x: 80, y: 1100 },
			width: 360
		},
		{
			id: 'handenboom',
			title: 'Handenboom',
			year: '2023',
			medium: 'potlood op papier',
			...drawingPaths('image009.jpg'),
			srcWidth: 4866,
			srcHeight: 3441,
			rotation: -2,
			portrait: { x: 564, y: 2960 },
			landscape: { x: 2124, y: 1800 },
			width: 600,
			track: {
				id: 'mozart-sonata-k280-adagio',
				title: 'Pianosonate nr. 2 in F, KV 280: Adagio',
				composer: 'Wolfgang Amadeus Mozart',
				src: asset('audio/mozart-piano-sonata-no-2-k280-adagio.m4a')
			}
		},
		{
			id: 'statue-of-venus',
			title: 'Statue of Venus',
			year: '2023',
			medium: 'potlood op papier',
			...drawingPaths('image007.jpg'),
			srcWidth: 2918,
			srcHeight: 4377,
			rotation: -3,
			portrait: { x: 1068, y: 800 },
			landscape: { x: 2642, y: 60 },
			width: 360
		},
		{
			id: 'torso',
			title: 'Torso',
			year: '2023',
			medium: 'potlood op papier',
			...drawingPaths('image010.jpg'),
			srcWidth: 3432,
			srcHeight: 4836,
			rotation: 2,
			portrait: { x: 564, y: 1520 },
			landscape: { x: 790, y: 1150 },
			width: 426
		},
		{
			id: 'de-man-van-achter',
			title: 'De man van achter',
			year: '2023',
			medium: 'potlood op papier',
			...drawingPaths('image008.jpg'),
			srcWidth: 3033,
			srcHeight: 4341,
			rotation: 3,
			portrait: { x: 60, y: 2240 },
			landscape: { x: 1760, y: 1100 },
			width: 400
		},
		{
			id: 'luisteren',
			title: 'Luisteren',
			year: '2026',
			medium: 'potlood op papier',
			...drawingPaths('image011.jpg'),
			srcWidth: 3452,
			srcHeight: 4854,
			rotation: 0,
			portrait: { x: 60, y: 1520 },
			landscape: { x: 2548, y: 1100 },
			width: 435,
			track: {
				id: 'beethoven-rondo-op51-no-1',
				title: 'Rondo in C majeur, op. 51 nr. 1: 2nd movement and coda',
				composer: 'Ludwig von Beethoven',
				src: asset('audio/beethoven-rondo-in-c-majeur-opus-51-no-1-2nd-movement-and-coda.m4a')
			}
		},
		{
			id: 'linten',
			title: 'Linten',
			year: '2026',
			medium: 'potlood op papier',
			...drawingPaths('image012.jpg'),
			srcWidth: 4752,
			srcHeight: 3429,
			rotation: 90,
			portrait: { x: 1068, y: 2240 },
			landscape: { x: 2104, y: 620 },
			width: 526
		},
		{
			id: 'de-vrouw',
			title: 'De vrouw',
			year: '2026',
			medium: 'potlood op papier',
			...drawingPaths('image013.jpg'),
			srcWidth: 3452,
			srcHeight: 4797,
			rotation: -2,
			portrait: { x: 1068, y: 1520 },
			landscape: { x: 164, y: 1800 },
			width: 435
		},
		{
			id: 'de-spanning',
			title: 'De spanning',
			year: '2026',
			medium: 'potlood op papier',
			...drawingPaths('image014.jpg'),
			srcWidth: 3509,
			srcHeight: 4923,
			rotation: 3,
			portrait: { x: 60, y: 2960 },
			landscape: { x: 1144, y: 1800 },
			width: 435
		}
	]
} satisfies import('./content-types').Atelier;

export const artist = {
	name: 'RvA',
	tagline: 'tekeningen en muziek'
};

export const entryDrawingId = atelier.entryDrawingId;

export const drawings: Drawing[] = atelier.drawings;

/** Drawings that carry audio — paired with `audio-player` track list. */
export const audioDrawings = audioDrawingsFrom(drawings);

const audioIndexByDrawingId = audioIndexMapFrom(drawings);

export function audioIndexForDrawing(drawingId: string): number {
	return audioIndexByDrawingId.get(drawingId) ?? -1;
}
