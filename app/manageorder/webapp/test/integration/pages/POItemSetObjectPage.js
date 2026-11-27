sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'ranjith.manageorder',
            componentId: 'POItemSetObjectPage',
            contextPath: '/POSet/Items'
        },
        CustomPageDefinitions
    );
});