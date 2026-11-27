sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'ranjith.manageorder',
            componentId: 'POSetList',
            contextPath: '/POSet'
        },
        CustomPageDefinitions
    );
});