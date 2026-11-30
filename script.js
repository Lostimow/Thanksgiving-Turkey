// Match our Thanksgiving turkey's symbols to its autumn colors
const palette = {
	'.': 'paper',
	'#': 'ink',
	's': 'shadow',
	'd': 'dark',
	'b': 'brown',
	'o': 'ochre',
	'r': 'rust',
	'c': 'copper',
	'O': 'orange',
	'a': 'amber',
	'g': 'gold',
	'C': 'cream',
	'w': 'wine'
};

const rows = [
	// Start our Thanksgiving turkey with its head and raised tail
	'.....#####........................',
	'....#rrOOr#.......................',
	'...#CrOCCOr#.......####...........',
	'...##OO#COO#.......#boo##.........',
	'..##rOOOOOO#.......#ddboo#........',
	'.#gggr#OOOO#......#dddddb###......',
	'#gggggr#OOr#......#sssds#boo#.....',
	'###aaar#OO#.......#ddds#dddoo#....',
	'...###r#OO#.......#ddds#sdddbo#...',
	'...#w#rO#O#.......#bbs#ddsddb##...',
	'..#ww#rO#O#......#sddbsddds##bo#..',
	'..#ww#rr#O#......#sdd#bbdd##ddbo#.',
	// Fill the body with warm Thanksgiving browns
	'...#####rOr#######ss#dddb#dsdddo#.',
	'.....#rOOOOrddddds##sddd#bddsddb#.',
	'....#rrOOOO#dbbbdddd#sd#ddbdsd###.',
	'....#rr#OO#sbbb#ddddd#sdddbd##db#.',
	'...#d##d##sbbbbb#ddddd#ddd##dsddo#',
	'...#boooooobbbbbo##dddsss#dbddsdo#',
	'...#doodoodbdbbbboo###dsdddbddsdb#',
	'...#oddbddbbdbbobboooo#sssss#####.',
	'...#boodoodbsbbbobddd#######......',
	'....#sdbddbbbsobbooobdd#..........',
	'....#obbbbbob#dobddd###...........',
	'.....#ooboobbd#dooood#............',
	'......#bbbbbbdd######.............',
	'.......#bbbbddddddds#.............',
	'........#sddddddss##..............',
	'.........#s#####dds#..............',
	'..........#sss#ddds#..............',
	// Add the legs and orange feet for the Thanksgiving strut
	'...........#s#.#dd#...............',
	'...........#c#..#c#...............',
	'...........#c#..#a#...............',
	'...........#c#..#a#...............',
	'.........###c####a#...............',
	'........#aacc#caaac#..............',
	'.......#a#c##a#a#a#...............'
];

const turkey = document.querySelector('.turkey');

// Build our Thanksgiving turkey from top to bottom, merging matching pixels
for (const pixels of rows) {
	const stops = [];

	for (let column = 0; column < pixels.length; column++) {
		if (pixels[column] !== pixels[column + 1]) {
			const color = palette[pixels[column]];
			// Zero clamps the next color to the previous stop, keeping our turkey crisp
			stops.push(`var(--${color}) 0 ${column + 1}em`);
		}
	}

	const row = document.createElement('div');
	row.style.setProperty('--row', stops.join(', '));
	turkey.append(row);
}
// Our Thanksgiving guest is ready, no oven required
