function createCard(title, cName, Views, monthsOld, duration, thumbnail) {
  let viewStr = Views;

  // Format views as string
  if (Views < 1000) {
      viewStr = Views;
  } else if (Views > 1000000) {
      viewStr = (Views / 1000000).toFixed(1) + "M";
  } else {
      viewStr = (Views / 1000).toFixed(1) + "K";
  }

  // Create card HTML
  let html = `<div class="card">
      <div class="img">
          <img src="${thumbnail}" alt="">
          <div class="capsule">
              ${duration}
          </div>
      </div>
      <div class="text">
          <h2>${title}</h2>
          <p>${cName} . ${viewStr} views . ${monthsOld}</p>
      </div>
  </div>`;

  // Append the card to the container
  document.querySelector(".container").innerHTML=document.querySelector(".container").innerHTML+html;
}

createCard(
  "Learn JavaScript in 1 Hour | Complete Guide",
  "CodeWithHarry",
  250000,
  "3 weeks ago",
  "1:10",
  "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLB6VzxANxt3dHm91HW9lLfDlxvmuA"
);

createCard(
  "Learn JavaScript in 2 Hour | Complete Guide",
  "CodeWithHarry",
  201 ,
  "5 weeks ago",
  "10:10",
  "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLB6VzxANxt3dHm91HW9lLfDlxvmuA"
);
createCard(
  "Learn JavaScript in 1 Hour | Complete Guide",
  "CodeWithHarry",
  2000,
  "3 weeks ago",
  "1:10",
  "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLB6VzxANxt3dHm91HW9lLfDlxvmuA"
);
createCard(
  "this is abhi blog",
  "CodeWithHarry",
  250000,
  "3 weeks ago",
  "1:10",
  "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLB6VzxANxt3dHm91HW9lLfDlxvmuA"
);

