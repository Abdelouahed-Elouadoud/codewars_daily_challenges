function toCamelCase(str) {
    if (!str) return '';

    return str
        .split(/[-_]/) // split by dash or underscore
        .map((word, index) => {
            if (index === 0) return word; // keep the first word as is
            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join('');
}

console.log(toCamelCase("the_stealth_warrior")); // "theStealthWarrior"
console.log(toCamelCase("The-Stealth-Warrior")); // "TheStealthWarrior"