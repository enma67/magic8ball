/**
 * Magic 8 Ball responses
 * Source from: https://en.wikipedia.org/wiki/Magic_8_Ball
 */

const affirmative = [
	"It is certain",
	"It is decidedly so",
	"Without a doubt",
	"Yes definitely",
	"You may rely on it",
	"As I see it, yes",
	"Most likely",
	"Outlook good",
	"Yes",
	"Signs point to yes",
];

const neutral = [
	"Reply hazy, try again",
	"Ask again later",
	"Better not tell you now",
	"Cannot predict now",
	"Concentrate and ask again",
];

const negative = [
	"Don't count on it",
	"My reply is no",
	"My sources say no",
	"Outlook not so good",
	"Very doubtful",
];

/**
 * Random algorithm
 * Basically we pick a random number through 0 - 2 to pick a Category
 * - 0 is Affirmative
 * - 1 is Neutral
 * - 2 is Negative
 *
 * After getting a category we pick a random response and print it.
 */

// helper function to not repeat myself
function pickRandomResponse(category) {
	let finalCategory;
	if (category === 0) finalCategory = affirmative;
	if (category === 1) finalCategory = neutral;
	if (category === 2) finalCategory = negative;

	const index = Math.floor(Math.random() * finalCategory.length);
	const response = finalCategory[index];
	return response;
}

// new question input (it never gets used anyways)
process.stdout.write("Question: ");

process.stdin.setEncoding("utf8");
process.stdin.resume();

process.stdin.once("data", (_unused) => {
	// ignore!
	process.stdin.pause(); 

	const category = Math.floor(Math.random() * 2);
	const response = pickRandomResponse(category);

	// add some flair with "8 Ball: response"
	console.log("8 Ball: " + response);
});
