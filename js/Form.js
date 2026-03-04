// Implementación concreta de Form
class Form extends IForm {
    constructor() {
        super();
        this.title = "Formulario";
        this.components = [];
        this.className = "col-6 mx-auto";
    }
    
    setTitle(title) {
        this.title = title;
        return this;
    }
    
    addComponent(component) {
        this.components.push(component);
        return this;
    }
    
    render() {
        const formDiv = document.createElement('div');
        formDiv.className = this.className;
        
        // Título
        const title = document.createElement('h2');
        title.className = 'text-center mb-4';
        title.textContent = this.title;
        formDiv.appendChild(title);
        
        // Crear elemento form
        const formElement = document.createElement('form');
        
        // Componentes
        this.components.forEach(component => {
            const wrapper = document.createElement('div');
            wrapper.className = 'mb-3';
            wrapper.appendChild(component.render());
            formElement.appendChild(wrapper);
        });
        
        formDiv.appendChild(formElement);
        return formDiv;
    }
}