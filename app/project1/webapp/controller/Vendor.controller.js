sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], (Controller, UIComponent, Filter, FilterOperator) => {
    "use strict";

    return Controller.extend("project1.controller.Vendor", {

        onInit() {
            // OData model is usually set in manifest.json
            // Example: this.getView().setModel(this.getOwnerComponent().getModel());
        }
    });
});
