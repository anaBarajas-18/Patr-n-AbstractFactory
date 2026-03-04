// Factory para estilo Darktech
class DarktechFactory extends IAbstractFactory {
    createButton() {
        const button = new Button();
        button.className = "btn btn-primary darktech-btn";
        return button;
    }
    
    createForm() {
        const form = new Form();
        form.className = "col-6 mx-auto darktech-form";
        return form;
    }
    
    createLabel() {
        const label = new Label();
        label.className = "form-label darktech-label";
        return label;
    }
    
    createInput() {
        const input = new Input();
        input.className = "form-control darktech-input";
        return input;
    }
}