// Implementación concreta de Label
class Label extends ILabel {
    constructor() {
        super();
        this.text = "Etiqueta";
        this.forId = "";
        this.className = "form-label";
    }
    
    setText(text) {
        this.text = text;
        return this;
    }
    
    setFor(forId) {
        this.forId = forId;
        return this;
    }
    
    render() {
        const label = document.createElement('label');
        label.htmlFor = this.forId;
        label.className = this.className;
        label.textContent = this.text;
        return label;
    }
}