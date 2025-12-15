sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], (Controller, UIComponent, Filter, FilterOperator, JSONModel, MessageToast) => {
    "use strict";

    return Controller.extend("project1.controller.VendDetail", {

        onInit() {
            // Attach route pattern matched event
            const oRouter = UIComponent.getRouterFor(this);
            oRouter.getRoute("vendDetail").attachPatternMatched(this._onRouteMatched, this);
        },

        _onRouteMatched(oEvent) {
            // Get VM Code from route
            const sVMCode = oEvent.getParameter("arguments").vm_code;

            if (!sVMCode) return;

            // Get the OData model (defined in manifest)
            const oModel = this.getOwnerComponent().getModel();

            // Read the vendor details from backend
            oModel.read(`/VendormasterSet('${sVMCode}')`, {
                success: (oData) => {
                    // Bind data to JSON model for the view
                    const oDetailModel = new JSONModel(oData);
                    this.getView().setModel(oDetailModel, "detail");
                },
                error: (oError) => {
                    MessageToast.show("Unable to fetch vendor details.");
                }
            });
        },

        onNavBack() {
            const oHistory = sap.ui.core.routing.History.getInstance();
            const sPreviousHash = oHistory.getPreviousHash();

            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                // fallback navigation
                const oRouter = UIComponent.getRouterFor(this);
                oRouter.navTo("Vendor", {}, true);
            }
        }

    });
});
