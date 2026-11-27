sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'ranjith/manageorder/test/integration/FirstJourney',
		'ranjith/manageorder/test/integration/pages/POSetList',
		'ranjith/manageorder/test/integration/pages/POSetObjectPage',
		'ranjith/manageorder/test/integration/pages/POItemSetObjectPage'
    ],
    function(JourneyRunner, opaJourney, POSetList, POSetObjectPage, POItemSetObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            launchUrl: sap.ui.require.toUrl('ranjith/manageorder') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onThePOSetList: POSetList,
					onThePOSetObjectPage: POSetObjectPage,
					onThePOItemSetObjectPage: POItemSetObjectPage
                }
            },
            opaJourney.run
        );
    }
);