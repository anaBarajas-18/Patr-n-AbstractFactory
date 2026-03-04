// Implementación concreta de Input
class Input extends IInput {
    constructor() {
        super();
        this.placeholder = "";
        this.type = "text";
        this.id = "";
        this.className = "form-control";
    }
    
    setPlaceholder(placeholder) {
        this.placeholder = placeholder;
        return this;
    }
    
    setType(type) {
        this.type = type;
        return this;
    }
    
    setId(id) {
        this.id = id;
        return this;
    }
    
    render() {
        const input = document.createElement('input');
        input.type = this.type;
        input.id = this.id;
        input.placeholder = this.placeholder;
        input.className = this.className;
        return input;
    }
}