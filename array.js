//ARRAYS
//FUNCTIONS


let interns = [
    {name: "Joseph", 
    scores: { task1: 80, task2: 75, task3: 64, task4: 92, task5: 88} 
    },

    {name: "Debra",
     scores: { task1: 95, task2: 60, task3: 45, task4: 89, task5: 82}
    },

    {name: "Micheal",
     scores: { task1: 50, task2: 85, task3: 70, task4: 33, task5: 20}
    },

    {name: "Jenny",
     scores: { task1: 30, task2: 78, task3: 96, task4: 65, task5: 10}
    },

    {name: "Micheal",
     scores: { task1: 25, task2: 59, task3: 86, task4: 99, task5: 70}
    },
];

function calculateAverage(interns) {
    let scores = Object.values(interns.scores);
    let total = scores.reduce((sum, score) => sum + score, 0);
    return total / scores.length
};

interns.forEach(interns => {
    console.log(interns.name + " 's average is " +
    calculateAverage(interns));
});