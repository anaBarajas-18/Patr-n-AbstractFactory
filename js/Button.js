
// Implementación concreta de Button
class Button extends IButton {
    constructor() {
        super();
        this.text = "Botón";
        this.type = "button";
        this.className = "btn btn-primary";
    }
    
    setText(text) {
        this.text = text;
        return this;
    }
    
    setType(type) {
        this.type = type;
        return this;
    }
    
    render() {
        const button = document.createElement('button');
        button.type = this.type;
        button.className = this.className;
        button.textContent = this.text;
        return button;
    }
}