async function loadData() {
    // OR return (await fetch("pages.json")).json();
    const response = await fetch("/data.json");
    const data = await response.json();
    
    return data;
}

document.addEventListener("DOMContentLoaded", async () => {
    let data = [];

    try {
        data = await loadData();
        console.log("Fetch successful")
    } catch (error) {
        console.log("Fetch unsuccessful");
        console.log(error);
    }

    let graphics = data.graphics;
    let photos = data.photography;
    let illus = data.illustration;
    let misc = data.misc;
    let all = graphics.concat(photos, illus);
    let idArray = [];
    
    // Creats idArray of all project IDs
    all.forEach(project => {
        idArray.push(project.id);
    });

    // for handleClick
    const replace = document.querySelectorAll('.replace');
    const infoReplace = document.querySelector('#info-replace');
    const mainReplace = document.querySelector('#main-replace');
    const content = document.querySelector('.content');
    const replaceTitle = document.querySelector('#replace-title');
    
    function handleClick(id) {
        console.log('text');
        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

        // If no id is passed, content appears. Should probably make an error page for this.
        if (id==='' || idArray.indexOf(id)===-1) {
            content.style.display = "flex";
            replace.forEach(item => {
                item.style.display = "none";
            });
            replaceTitle.innerHTML = `Work`;
            return;

        // If id exists in idArray, show replace(page)
        } else if (idArray.indexOf(id)!=-1) {
            content.style.display = "none";
            replace.forEach(item => {
                item.style.display = "flex";
            });
        }
        
        // Finds project with same id as id clicked
        const project = graphics.find(project => project.id === id);

        // Makes <li> list of services
        const services = project.services.map(service => `<p class="txt-white mb-0">${service}</p>`).join('');

        //Makes media
        let media = project.media.map(row => {

            const colSize = 12 / row.length;
        
            return row.map(item => {
        
                // IMAGE
                if (item.type === "image") {
                    return `
                        <div class="col col-12 col-md-${colSize}">
                            <img src="${item.src}" class="${item.class} page-media" loading="lazy">
                        </div>
                    `;
                }
                
                // IMAGES STAY IN ROW OF 2 AT SMALLEST SCREEN - MUST BE EVEN NUMBER OF ITEMS
                if (item.type === "image-col") {
                    return `
                        <div class="col col-6 col-md-${colSize}">
                            <img src="${item.src}" class="${item.class} page-media" loading="lazy">
                        </div>
                    `;
                }
        
                // VIDEO
                if (item.type === "video") {
                    return `
                        <div class="col col-12 col-md-${colSize}">
                            <video class="project-media page-media" autoplay muted loop playsinline>
                                <source src="${item.src}" type="video/mp4">
                            </video>
                        </div>
                    `;
                }

                //COPY TEXT LIGHT TITLE WHITE TEXT
                if (item.type === "copy"){
                    return `
                        <div class="col col-12 ${item.style}">
                            <p class="txt-white-sm">${item.text}</p>
                        </div>
                    `
                }
                if (item.type === "body"){
                    return `
                        <div class="col col-12 ${item.style}">
                            <p class="txt-white">${item.body}</p>
                        </div>
                    `
                }
                //COPY TEXT W LIGHT BODY
                if (item.type === "copy-body"){
                    return `
                        <div class="col col-12 col-lg-6 ${item.style}">
                            <p class="txt-white-sm" style="margin-bottom:0;">${item.text}</p>
                            <p class="txt-white">${item.body}</p>
                        </div>
                        <div class="col col-12 col-lg-6"></div>
                    `
                }
                // TEXT + IMG (TEXT LIGHT) VERTICAL SUBTITLE HALF ROW
                if (item.type === "text-img-vt") {
                    return `
                        <div class="col col-12 col-lg-6">
                            <p class="txt-white-sm">${item.text}</p>
                            <img src="${item.src}" class="${item.class} page-media" loading="lazy">
                        </div>
                    `
                }
                // TEXT + IMG (TEXT LIGHT) HORIZONTAL CAPTION HALF ROW
                if (item.type === "text-img-hz") {
                    return `
                        <div class="col col-12 col-lg-6">
                            <div class="col col-12">
                                <p class="txt-white-sm">${item.text}</p>
                            </div>
                            <div class="col col-12">
                                <img src="${item.src}" class="${item.class} page-media" loading="lazy">
                            </div>
                        </div>
                    `
                }
                // TEXT + IMG(S) (TEXT LIGHT) HORIZONTAL CAPTION HALF ROW
                if (item.type === "text-imgs-hz") {
                    return `
                        <div class="row d-flex flex-row col col-12 col-lg-6">
                            <div class="col col-12">
                                <p class="txt-white-sm">${item.text}</p>
                            </div>
                            <div class="col col-6">
                                <img src="${item.src[0]}" class="${item.class} page-media" loading="lazy">
                            </div>
                            <div class="col col-6">
                                <img src="${item.src[1]}" class="${item.class} page-media" loading="lazy">
                            </div>
                        </div>
                    `
                }
                // IMAGE LINK ROW - CAN APPLY TO IMAGES TOO IF NEEDED
                if (item.type === "img-link-row") {
                    return `
                    <div class="col col-${colSize}">
                        <a href="${item.link}">
                            <img src="${item.src}" class="${item.class} page-media" loading="lazy">
                        </a>    
                    </div>
                    `
                }
                //LINE
                if (item.type === "hr-line"){
                    return `
                    <div class="col col-12 ${item.style}">
                        <hr class="txt-white line">
                    </div>
                    `
                }
        
            }).join('');
        
        }).join('');
        
        if (project) {
            infoReplace.classList.add("row");
            mainReplace.classList.add("row");
            replaceTitle.innerHTML = `${project.title}`;
            infoReplace.innerHTML = `
                <div class="col col-12 col-lg-6 mt-5">
                    <p class="txt-white-sm">About</p>
                    <p class="txt-white">${project.text}</p>
                </div>
                <div class="col col-3"></div>
                <div class="col col-12 col-lg-3 mt-5">
                    <p class="txt-white-sm">Services</p>
                    <p class="txt-white mb-0">${services}</p>
                </div>
            `;
            media += `<div class="col col-12 mt-5"><hr class="txt-white line"></div>`;
            mainReplace.innerHTML = `
                ${media}
            `;
            if (window.instgrm?.Embeds) {
                window.instgrm.Embeds.process();
            }
            
        }
        console.log("DONE");
        return;
    }

    // for misc
    function handleClickMisc(){
        const container = document.querySelector(".gallery");

        misc.forEach((item, i) => {
            // Create wrapper
            const wrapper = document.createElement("div");
            wrapper.classList.add("col", "col-12", "col-lg-3", "gallery-item");

            let media;

            if (item.file.endsWith(".webp")) {
                media = document.createElement("img");
                media.src = `/Portfolio-Content/misc/1/${item.file}`;
                media.loading = "lazy";
            } else if (item.file.endsWith(".mp4")) {
                media = document.createElement("video");
                media.src = `/Portfolio-Content/misc/1/${item.file}`;
                media.autoplay = true;
                media.muted = true;
                media.loop = true;
                media.playsInline = true;
            }

            if (!media) return;

            media.classList.add("gallery-img");

            // Descriptor
            const description = document.createElement("h5");
            description.classList.add("txt-white-misc", "mb-0");
            description.textContent = item.description;

            // Descriptor 2
            const sub = document.createElement("p");
            sub.classList.add("txt-light-sm");
            sub.textContent = item.sub;

            // Divider
            const divider = document.createElement("hr");
            divider.classList.add("txt-white", "line");

            wrapper.appendChild(media);
            wrapper.appendChild(description);
            wrapper.appendChild(sub);
            wrapper.appendChild(divider);

            container.appendChild(wrapper);
            
            // Add full-width divider after every 4 items
            if ((i + 1) % 4 === 0) {
                const divider = document.createElement("div");
                divider.classList.add("col", "col-12");
                divider.innerHTML = `<hr class="txt-white line gallery-divider">`;
                container.appendChild(divider);
            }
            
        });
    }
    

    //If page has been preloaded, url hash passed through handleClick()
    const path = window.location.pathname;
    const hash = window.location.hash;
    if (path === "/work/") {
        handleClick(hash.substring(1));
    } else if (path === "/misc/") {
        handleClickMisc();
    }

    window.onpopstate = function() {
        const path = window.location.pathname;
        const hash = window.location.hash;
        if (path === "/work/") {
            handleClick(hash.substring(1));
        } else if (path === "/misc/") {
            handleClickMisc();
        }
    }
});


