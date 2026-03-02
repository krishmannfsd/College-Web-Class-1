// function submitForm() {
//     event.preventDefault();

//     let name = document.getElementById("name").value;
//     let internship = document.getElementById("internship").value;

//     document.getElementById("message").innerText =
//         "Thank you " + name + "! Your application for " + internship + " internship has been submitted successfully.";
// }

// var a = 3453
// let b = 456

// console.log(a)
// console.log(b)
// const setinterval(() => {
//     console.log("After 2 sec"))
// }, 2000)
// clearTimeout(timeout)
// const interval = setinterval((( => {
//                 console.log("printing at every two seconds"))
//         }, 2000) setTimeout(() = > { clear Interval(interval) }, 10000)

// let count = 0;

// const inertval = setInterval(() = >
//     count + = 1 console.log(count) if (count === 10) { clear Interval(interval) }, 1000)
// 
/*function greet() {
    console.log("inside print")

}


function greet(print) { //higher order function
    setTimeout(() => {
        console.log("hello students")
        print()
    }, 2000)
}
greet(print)*/



/*console.log("staring homework...");
setTimeout(() => {
    console.log("Homework done!");
    console.log("Starting dinner...");

    setTimeout(() => {
        console.log("Dinner done!")
        console.log("Getting ready to go out...");

        setTimeout(() => {
            console.log("Going to the playground!");
        }, 1000); //after dinner
    }, 1500); //dinner time
}, 2000); //homework time*/



/*function finishHomework(callback) {
    console.log("Starting homework...");
    setTimeout(() => {
        console.log("Homework done!");
        callback();
    }, 2000);
}

function eatDinner(callback) {
    console.log("Starting dinner...");
    setTimeout(() => {
        console.log("Dinner done!");
        callback();
    }, 1500)
}

function goToPlayground() {
    console.log("Going to the playground");
}

finishHomework(() => {
    eatDinner(() => {
        goToPlayground();
    });
});*/


/*const homeworkPromise = new Promise((resolve, reject) => {
    console.log(" I promise to do my homework by tomorrow.");

    setTimeout(() => {
        const didHomework = true;

        if (didHomework) {
            resolve("I finished my homework and submitted it!");
        } else {
            reject("I forgot to do my homework.");
        }
    }, 3000);
});
console.log("waiting for the homework to finish...");
console.log("homeworkPromise");*/
/*console.log("ITs the first line")
console.log(sample)
console.log("Its the last line")

console.log("ITs the first line")
try {
    console.log(sample)
} catch (err) {
    console.log(err)
}
console.log("Its the last line")

console.log("ITs the first line")
try {
    console.log(sample)
} catch (err) {
    console.error(err)
}
console.log("Its the last line")


console.log("ITs the first line")
try {
    console.log(sample)
} catch (err) {
    console.warn(err)
}
console.log("Its the last line")*/


/*console.log("ITs the first line")
try {
    let age = 17;
    if (age < 18) {
        throw new Error("You are not eligible")


    }
    let sample;
    for (let i = 0; i < 10; i++) {
        sample = i
    }
    // console.log(sample)
} catch (e) {
    console.log(e)
    throw new Error("Something went wrong")
} finally {
    console.log("finally block")

}
console.log("Its the last line")



async function grtData() {
    try {
        const response = await fetch("https://dummyjson.com/products")
        const data = await response.json()
        console.log(response.ok)
        if (!response.ok) {
            throw new error("Something went wrong")
        }
        data.products.forEach((product) => {
            console.log(product.title)
        })
    } catch (e) {
        console.log(e)
    }
}
getData()*/

/*function generate() {
    yield 1
    yield 2
    yield 3
}
const res = generate()
console.log(res.next())*/

/*function add(a) {

    return function(b) {
        return function(c)
    }
}*/

/*const add = a => b => c => a + b + c
console.log(add(2)(3)(4))
const first = add(34)
const second = first(23)
const third = second(2)
console.log(third)

async function getWeather */
const API_KEY = "0133cc5316757ac730cc46ae342334e4";

const city = document.querySelector("#city");
const search = document.querySelector("#search");
const container = document.querySelector(".info");

let visitedCities = [];

search.addEventListener("click", async(e) => {
        e.preventDefault();

        const data = city.Value;
        if (data) {
            try {
                const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${data}&appid=${API_KEY}`)
                const weatherData = await response.json();
                console.log(weatherData);

                if (weatherData.cod === 200) {
                    container.innerHTML = `
                <P>City: ${weatherData.name}</p>
                <p>Temp: ${(weatherData.main.temp-273).toFixed(1)}C</p>
                <p>Weather: ${weatherData.weather[0].main}</p>
                <p>Humidity: ${weatherData.main.humidity}</p>
                <p>Wind: ${weatherData.wind.speed} miles/hr</p>`;

                    if (!visitedCities.includes(city)) {
                        visitedCities.push(data);
                        localStorage.setItem("visitedCities", JSON.stringify(visitedCities));
                    }
                    shownHistory();

                } else {
                    container.innerHTML = `<h3>Weather Info Not Available</h3>
                <p>${weatherData.message}</p>`
                }
            } catch (e) {
                console.log(e)
            }
        }
    }

);

function shownHistory() {
    history.innerHTML = ""
    const cities = JSON.parse(localStorage.getItem("visitedCities"))
    if (cities) {
        cities.forEach((city) => {
            const li = document.createElement("button")
            li.textContent = city
            li.addEventListener("click", () => {
                searchWeather(city)
            })
            history.appendChild(li)
        })
    }
}

shownHistory()