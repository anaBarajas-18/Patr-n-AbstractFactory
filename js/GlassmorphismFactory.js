// Factory para estilo Glassmorphism
class GlassmorphismFactory extends IAbstractFactory {
    createButton() {
        const button = new Button();
        button.className = "btn btn-primary glassmorphism-btn";
        return button;
    }
    
    createForm() {
        const form = new Form();
        form.className = "col-6 mx-auto glassmorphism-form";
        return form;
    }
    
    createLabel() {
        const label = new Label();
        label.className = "form-label glassmorphism-label";
        return label;
    }
    
    createInput() {
        const input = new Input();
        input.className = "form-control glassmorphism-input";
        return input;
    }
}