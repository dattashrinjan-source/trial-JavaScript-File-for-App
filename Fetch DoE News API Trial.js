async function getNews() {

    try {

        let newsAPI = await fetch(`https://dapex.admin.gov.ky/govapps/doe_back_office/doe_api/news`);

        if (!newsAPI.ok) {
            throw new Error(`Couldn't fetch API`)
        }

        let newsJSON = await newsAPI.json();
        return newsJSON;
        
    }
    catch (error) {
        console.error(error);
    }

    

}



function addNews(JSON) {
    
    let container = document.querySelector("#carouselExample");

    let currID = JSON.items[0].id;
    // let currID = 81;


    
    JSON.items.forEach(item => {

        // console.log(item);

        let slide = document.createElement("div");
        slide.classList.add("carousel-item");

        if (item.id === currID) {
            slide.classList.add("active");
        }


        let newsLink = document.createElement("a");
        newsLink.href = item.url;
        newsLink.target = "_blank";
        let imgURL =  item.imageurl;
        let alt = item.title;

        let img = document.createElement("img");
        img.classList.add("imgSlide");
        slide.id = item.id;


        img.src = imgURL;
        img.alt = alt;

        newsLink.appendChild(img);
        slide.appendChild(newsLink);
        container.appendChild(slide);


        let title = document.createElement("h5");
        title.textContent = item.title;

        let excerpt = document.createElement("p");
        excerpt.textContent = item.excerpt;

        const options = {
            year: "numeric",
            month: "long",
            day: "numeric"
        };

        let date = document.createElement("p");
        date.classList.add("newsDate");
        let newDate = new Date(item.dateiso);
        const formattedDate = newDate.toLocaleDateString("en-US", options);

        date.textContent = formattedDate;

        slide.appendChild(title);
        slide.appendChild(excerpt);
        slide.appendChild(date);

    });

}

// let nxtButton = document.getElementById("nextNews");
// let prevButton = document.getElementById("prevNews");


getNews().then(newsJSON => {
    let nxtButton = document.getElementById("nextNews");
    let prevButton = document.getElementById("prevNews");
    
    
    addNews(newsJSON);
    

    nxtButton.addEventListener("click", function() {

        let currSlide = document.querySelector(".active");
        let currIMG = currSlide.querySelector("img").src;

        let firstID = newsJSON.items[0].id;
        // console.log(firstID);
        let lastID = newsJSON.items[newsJSON.items.length - 1].id;
        // console.log(lastID);
        

        let item = newsJSON.items.find(item => 
            item.imageurl === currIMG
        );

        // console.log(item.id);

        if (item.id === lastID) {
            
            let nxtSlide = document.getElementById(firstID);
            
            currSlide.classList.remove("active");
            nxtSlide.classList.add("active");
            
            
        }
        else {
            let index = newsJSON.items.findIndex(item => item.imageurl === currIMG);


            // console.log(newsJSON.items[index+1].id)
            let next = newsJSON.items[index + 1].id;

            let nxtSlide = document.getElementById(next);

            currSlide.classList.remove("active");
            nxtSlide.classList.add("active");
        }
    });

    prevButton.addEventListener("click", function() {
        let currSlide = document.querySelector(".active");
        let currIMG = currSlide.querySelector("img").src;

        let firstID = newsJSON.items[0].id;
        // console.log(firstID);
        let lastID = newsJSON.items[newsJSON.items.length - 1].id;
        // console.log(lastID);



        let item = newsJSON.items.find(item => 
            item.imageurl === currIMG
        );

        // console.log(item.id);

        if (item.id === firstID) {
            
            let nxtSlide = document.getElementById(lastID);
            
            currSlide.classList.remove("active");
            nxtSlide.classList.add("active");
            
            
        }
        else {
            let index = newsJSON.items.findIndex(item => item.imageurl === currIMG);


            // console.log(newsJSON.items[index+1].id)
            let next = newsJSON.items[index - 1].id;

            let nxtSlide = document.getElementById(next);

            currSlide.classList.remove("active");
            nxtSlide.classList.add("active");
        }
    })

});





async function getMarineLaws() {

    try {
        let lawsAPI = await fetch(`https://dapex.admin.gov.ky/govapps/doe_back_office/doe_api/marine_laws`);

        if (!lawsAPI.ok) {
            throw new Error(`Couldn't fetch API`)
        }
        
        let lawsJSON = await lawsAPI.json();

        // console.log(lawsJSON);

        let marineStr = lawsJSON.items[0].marinejson;

        let parsed = JSON.parse(marineStr);
        
        // console.log(marineStr);
        // console.log(parsed);

        return parsed;
        


    }
    catch (error) {
        console.log(error);
    }
}

getMarineLaws().then(JSON => {

    JSON.forEach(item => {

        let container = document.createElement("div");
        let catName = document.createElement("h5");
        let descBull = document.createElement("ul");
        container.classList.add("category");

        // console.log(item.name);

        catName.textContent = item.name;

        container.appendChild(catName);
        
        
        item.regulations.forEach(rule => {

            let points = document.createElement("p");

            if (!rule.title) {
                points.innerHTML = `<li>${rule.description}</li>`
            }
            else {
                points.innerHTML = `<li><span style=""><span style="font-weight: 500">${rule.title}</span> 
                                    <span style="color = rgb(189, 189, 189)">${rule.description}</span></li>`;
            }

            // console.log(points);

            descBull.appendChild(points);
            container.appendChild(descBull);


        })

        let contacts = document.getElementById("contacts");

        contacts.appendChild(container);

        



    })

});


async function getImage() {

    try {
        let imgAPI = await fetch(`https://dapex.admin.gov.ky/govapps/doe_back_office/doe_api/images`);

        if (!imgAPI.ok) {
            throw new Error("Couldn't fetch API")
        }

        let imgJSON = await imgAPI.json();

        console.log(imgJSON);
        return imgJSON;

    }
    catch(error) {
        console.error(error);
    }


}

getImage().then(JSON => {
    JSON.items.forEach(item => {
        let img = document.createElement("img");
        let blob = item.doe_image;

        let blobUrl = `data:image/png;base64,${blob}`;

        img.src = blobUrl;
        
        document.body.appendChild(img);
    })
});