sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent"
], (Controller,UIComponent) => {
    "use strict";

    return Controller.extend("project1.controller.Card", {
        onInit() {
        },
        press1: function () {
            this.getOwnerComponent().getRouter().navTo("RouteView2");
        },
        pressVendor: function () {
            this.getOwnerComponent().getRouter().navTo("RouteVendor");
        },
        pressMaterial: function () {
            this.getOwnerComponent().getRouter().navTo("RouteMaterial");
        },
        pressPOHeader: function () {
            this.getOwnerComponent().getRouter().navTo("RoutePOHeader");
        },
        pressPOItem: function () {
            this.getOwnerComponent().getRouter().navTo("RoutePOItem");
        },
        pressGRHeader: function () {
            this.getOwnerComponent().getRouter().navTo("RouteGRHeader");
        },
        pressGRItem: function () {
            this.getOwnerComponent().getRouter().navTo("RouteGRItem");
        },
        pressInventoryHeader: function () {
            this.getOwnerComponent().getRouter().navTo("RouteInvoiceHeader");
        },
        pressInventoryItem: function () {
            this.getOwnerComponent().getRouter().navTo("RouteInvoiceItem");
        },
        pressAudit: function () {
            this.getOwnerComponent().getRouter().navTo("RouteView2");
        }
    });
});