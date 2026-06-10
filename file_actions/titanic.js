import fs from "node:fs";

fs.readFile('../train.csv', 'utf8', (err, data) => {
    if (err) {
        console.error(err);
    } else {
        const arr = data.split("\n");
        arr.shift();
        let fare = 0;
        let age = 0;
        let fare_class_1 = 0;
        let fare_class_2 = 0;
        let fare_class_3 = 0;
        let count_1 = 0;
        let count_2 = 0;
        let count_3 = 0;
        let survive = 0;
        let non_survive = 0;
        let survive_w = 0;
        let survive_m = 0;
        let survive_c = 0;
        let non_survive_w = 0;
        let non_survive_m = 0;
        let non_survive_c = 0;

        for (const line of arr) {
            const row = line.split(',')
            fare += +row[10];
            if (+row[2] === 1) {
                fare_class_1 += +row[10];
                count_1++;

            } else if (+row[2] === 2) {
                fare_class_2 += +row[10];
                count_2++;
            } else if (+row[2] === 3) {
                fare_class_3 += +row[10];
                count_3++;
            }

            if (+row[1] === 0) {
                if (row[5] === 'male') {
                    non_survive++;
                    if (+row[6] >= 18) {
                        non_survive_m++;
                    } else {
                        non_survive_c++;
                    }
                } else if (row[5] === 'female') {
                    non_survive++;
                    if (+row[6] >= 18) {
                        non_survive_w++;
                    } else {
                        non_survive_c++;
                    }
                }
            } else if (+row[1] === 1) {
                if (row[5] === 'male') {
                    survive++;
                    if (+row[6] >= 18) {
                        survive_m++;
                    } else {
                        survive_c++;
                    }
                } else if (row[5] === 'female') {
                    survive++;
                    if (+row[6] >= 18) {
                        survive_w++;
                    } else {
                        survive_c++;
                    }
                }

            }}
            let avg_1 = (fare_class_1 / count_1)
            let avg_2 = (fare_class_2 / count_2)
            let avg_3 = (fare_class_3 / count_3)
            // console.log(fare.toFixed(2)); //Two last numbers is NaN. I think it's too big numbers.
            // console.log(count_1)
            // console.log(avg_1);
            // console.log(avg_2);
            // console.log(avg_3);
            console.log(non_survive);
            console.log(survive);
            console.log(non_survive_w);
            console.log(non_survive_m);
            console.log(non_survive_c);
            console.log(survive_w);
            console.log(survive_m);
            console.log(survive_c);

        }
    }
)

