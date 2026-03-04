// Factory para estilo Minimalist
class MinimalistFactory extends IAbstractFactory {
    createButton() {
        const button = new Button();
        button.className = "btn btn-primary minimalist-btn";
        return button;
    }
    
    createForm() {
        const form = new Form();
        form.className = "col-6 mx-auto minimalist-form";
        return form;
    }
    
    createLabel() {
        const label = new Label();
        label.className = "form-label minimalist-label";
        return label;
    }
    
    createInput() {
        const input = new Input();
        input.className = "form-control minimalist-input";
        return input;
    }
}