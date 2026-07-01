onload = () =>{ 

    let main = document.getElementById('main-container');
    let box = main.querySelector('.dragBox');

    box.ondragstart = (e) => {

        e.dataTransfer.setData('text/plain', e.target.id);
        box.classList.add('bg-gray');
    }

    box.ondragend = (e) => {

        box.classList.remove('bg-gray');
    }

    for(const z of document.querySelectorAll('.zone')){
        z.ondragover = (e) => {
            e.preventDefault();
            z.classList.add('zone-over');
        };

        z.ondragleave = (e) => {
            e.preventDefault();
            z.classList.remove('zone-over');
        };

        z.ondrop = (e) => {
            e.preventDefault();
            const id = e.dataTransfer.getData('text/plain');
            const elem = document.getElementById(id);
            z.appendChild(elem);
            z.classList.remove('zone-over');
        };
    }   
};