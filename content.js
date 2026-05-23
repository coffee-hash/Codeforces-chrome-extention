console.log("Extension is Running");

const currentUrl = window.location.pathname;
const parts = currentUrl.split("/");
const handle = parts[2];

async function main() {
  const URL = `https://codeforces.com/api/user.status?handle=${handle}`;
  const response = await fetch(URL);
  const data = await response.json();

  if (data.status === "FAILED") {
    console.log("No Username found");
    return;
  }

  const today = new Date();
  const dateOnly = today.toLocaleDateString();

  const solvedToday = new Set();

  for (let prob of data.result) {
    if (prob.verdict === "OK") {
      const temp = new Date(prob.creationTimeSeconds * 1000);
      const probDate = temp.toLocaleDateString();

      if (probDate === dateOnly) {
        const problemId = `${prob.problem.contestId} - ${prob.problem.index}`;
        solvedToday.add(problemId);
      }
    }
  }

  const numberToday = solvedToday.size;
  console.log("Solved Today: ", numberToday);

  const newDiv = document.createElement("div");
  newDiv.innerHTML = `<span class="todayNumber">${numberToday} problems</span> <span class="todayLabel">solved today</span>`;
  newDiv.className = "todayCount";

  const parentDiv = document.querySelector("._UserActivityFrame_countersRow");
  parentDiv.append(newDiv);
}

main();
