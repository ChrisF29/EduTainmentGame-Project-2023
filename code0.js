gdjs.LoginScreenCode = {};
gdjs.LoginScreenCode.GDLoginBGObjects1= [];
gdjs.LoginScreenCode.GDLoginBGObjects2= [];
gdjs.LoginScreenCode.GDNameInputObjects1= [];
gdjs.LoginScreenCode.GDNameInputObjects2= [];
gdjs.LoginScreenCode.GDConfirmBTNObjects1= [];
gdjs.LoginScreenCode.GDConfirmBTNObjects2= [];
gdjs.LoginScreenCode.GDLoginInfoObjects1= [];
gdjs.LoginScreenCode.GDLoginInfoObjects2= [];
gdjs.LoginScreenCode.GDMariaObjects1= [];
gdjs.LoginScreenCode.GDMariaObjects2= [];
gdjs.LoginScreenCode.GDChrisObjects1= [];
gdjs.LoginScreenCode.GDChrisObjects2= [];
gdjs.LoginScreenCode.GDAmielObjects1= [];
gdjs.LoginScreenCode.GDAmielObjects2= [];
gdjs.LoginScreenCode.GDWillyObjects1= [];
gdjs.LoginScreenCode.GDWillyObjects2= [];
gdjs.LoginScreenCode.GDUsiObjects1= [];
gdjs.LoginScreenCode.GDUsiObjects2= [];
gdjs.LoginScreenCode.GDCharacDecoyObjects1= [];
gdjs.LoginScreenCode.GDCharacDecoyObjects2= [];
gdjs.LoginScreenCode.GDCoinTEXTObjects1= [];
gdjs.LoginScreenCode.GDCoinTEXTObjects2= [];
gdjs.LoginScreenCode.GDUsernameTextObjects1= [];
gdjs.LoginScreenCode.GDUsernameTextObjects2= [];
gdjs.LoginScreenCode.GDCoinObjects1= [];
gdjs.LoginScreenCode.GDCoinObjects2= [];
gdjs.LoginScreenCode.GDUserLabelObjects1= [];
gdjs.LoginScreenCode.GDUserLabelObjects2= [];
gdjs.LoginScreenCode.GDMariaCharacObjects1= [];
gdjs.LoginScreenCode.GDMariaCharacObjects2= [];
gdjs.LoginScreenCode.GDChrisCharacObjects1= [];
gdjs.LoginScreenCode.GDChrisCharacObjects2= [];
gdjs.LoginScreenCode.GDUSICharacObjects1= [];
gdjs.LoginScreenCode.GDUSICharacObjects2= [];
gdjs.LoginScreenCode.GDWillyCharacObjects1= [];
gdjs.LoginScreenCode.GDWillyCharacObjects2= [];
gdjs.LoginScreenCode.GDAmielCharacObjects1= [];
gdjs.LoginScreenCode.GDAmielCharacObjects2= [];
gdjs.LoginScreenCode.GDSaveBTNObjects1= [];
gdjs.LoginScreenCode.GDSaveBTNObjects2= [];
gdjs.LoginScreenCode.GDSaveButtonObjects1= [];
gdjs.LoginScreenCode.GDSaveButtonObjects2= [];
gdjs.LoginScreenCode.GDSaveInfoObjects1= [];
gdjs.LoginScreenCode.GDSaveInfoObjects2= [];
gdjs.LoginScreenCode.GDBorderedHudObjects1= [];
gdjs.LoginScreenCode.GDBorderedHudObjects2= [];
gdjs.LoginScreenCode.GDCoinDisplayHARDObjects1= [];
gdjs.LoginScreenCode.GDCoinDisplayHARDObjects2= [];
gdjs.LoginScreenCode.GDTutorialTOFBGObjects1= [];
gdjs.LoginScreenCode.GDTutorialTOFBGObjects2= [];
gdjs.LoginScreenCode.GDCloseTutorialTOFObjects1= [];
gdjs.LoginScreenCode.GDCloseTutorialTOFObjects2= [];
gdjs.LoginScreenCode.GDToFTutorialObjects1= [];
gdjs.LoginScreenCode.GDToFTutorialObjects2= [];
gdjs.LoginScreenCode.GDToFTutorialDescObjects1= [];
gdjs.LoginScreenCode.GDToFTutorialDescObjects2= [];
gdjs.LoginScreenCode.GDVideoTutorialTOFObjects1= [];
gdjs.LoginScreenCode.GDVideoTutorialTOFObjects2= [];
gdjs.LoginScreenCode.GDTutorialMCQBGObjects1= [];
gdjs.LoginScreenCode.GDTutorialMCQBGObjects2= [];
gdjs.LoginScreenCode.GDCloseTutorialMCQObjects1= [];
gdjs.LoginScreenCode.GDCloseTutorialMCQObjects2= [];
gdjs.LoginScreenCode.GDMCQTutorialObjects1= [];
gdjs.LoginScreenCode.GDMCQTutorialObjects2= [];
gdjs.LoginScreenCode.GDMCQTutorialDescObjects1= [];
gdjs.LoginScreenCode.GDMCQTutorialDescObjects2= [];
gdjs.LoginScreenCode.GDVideoTutorialMCQObjects1= [];
gdjs.LoginScreenCode.GDVideoTutorialMCQObjects2= [];
gdjs.LoginScreenCode.GDAboutUsBTNObjects1= [];
gdjs.LoginScreenCode.GDAboutUsBTNObjects2= [];


gdjs.LoginScreenCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("LoginBG"), gdjs.LoginScreenCode.GDLoginBGObjects1);
{for(var i = 0, len = gdjs.LoginScreenCode.GDLoginBGObjects1.length ;i < len;++i) {
    gdjs.LoginScreenCode.GDLoginBGObjects1[i].setXOffset(gdjs.LoginScreenCode.GDLoginBGObjects1[i].getXOffset() + (20 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("ConfirmBTN"), gdjs.LoginScreenCode.GDConfirmBTNObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LoginScreenCode.GDConfirmBTNObjects1.length;i<l;++i) {
    if ( gdjs.LoginScreenCode.GDConfirmBTNObjects1[i].IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.LoginScreenCode.GDConfirmBTNObjects1[k] = gdjs.LoginScreenCode.GDConfirmBTNObjects1[i];
        ++k;
    }
}
gdjs.LoginScreenCode.GDConfirmBTNObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NameInput"), gdjs.LoginScreenCode.GDNameInputObjects1);
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "CharacSelectScreen");
}{runtimeScene.getGame().getVariables().getFromIndex(0).setString((( gdjs.LoginScreenCode.GDNameInputObjects1.length === 0 ) ? "" :gdjs.LoginScreenCode.GDNameInputObjects1[0].getText()));
}}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.LoginScreenCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.LoginScreenCode.GDLoginBGObjects1.length = 0;
gdjs.LoginScreenCode.GDLoginBGObjects2.length = 0;
gdjs.LoginScreenCode.GDNameInputObjects1.length = 0;
gdjs.LoginScreenCode.GDNameInputObjects2.length = 0;
gdjs.LoginScreenCode.GDConfirmBTNObjects1.length = 0;
gdjs.LoginScreenCode.GDConfirmBTNObjects2.length = 0;
gdjs.LoginScreenCode.GDLoginInfoObjects1.length = 0;
gdjs.LoginScreenCode.GDLoginInfoObjects2.length = 0;
gdjs.LoginScreenCode.GDMariaObjects1.length = 0;
gdjs.LoginScreenCode.GDMariaObjects2.length = 0;
gdjs.LoginScreenCode.GDChrisObjects1.length = 0;
gdjs.LoginScreenCode.GDChrisObjects2.length = 0;
gdjs.LoginScreenCode.GDAmielObjects1.length = 0;
gdjs.LoginScreenCode.GDAmielObjects2.length = 0;
gdjs.LoginScreenCode.GDWillyObjects1.length = 0;
gdjs.LoginScreenCode.GDWillyObjects2.length = 0;
gdjs.LoginScreenCode.GDUsiObjects1.length = 0;
gdjs.LoginScreenCode.GDUsiObjects2.length = 0;
gdjs.LoginScreenCode.GDCharacDecoyObjects1.length = 0;
gdjs.LoginScreenCode.GDCharacDecoyObjects2.length = 0;
gdjs.LoginScreenCode.GDCoinTEXTObjects1.length = 0;
gdjs.LoginScreenCode.GDCoinTEXTObjects2.length = 0;
gdjs.LoginScreenCode.GDUsernameTextObjects1.length = 0;
gdjs.LoginScreenCode.GDUsernameTextObjects2.length = 0;
gdjs.LoginScreenCode.GDCoinObjects1.length = 0;
gdjs.LoginScreenCode.GDCoinObjects2.length = 0;
gdjs.LoginScreenCode.GDUserLabelObjects1.length = 0;
gdjs.LoginScreenCode.GDUserLabelObjects2.length = 0;
gdjs.LoginScreenCode.GDMariaCharacObjects1.length = 0;
gdjs.LoginScreenCode.GDMariaCharacObjects2.length = 0;
gdjs.LoginScreenCode.GDChrisCharacObjects1.length = 0;
gdjs.LoginScreenCode.GDChrisCharacObjects2.length = 0;
gdjs.LoginScreenCode.GDUSICharacObjects1.length = 0;
gdjs.LoginScreenCode.GDUSICharacObjects2.length = 0;
gdjs.LoginScreenCode.GDWillyCharacObjects1.length = 0;
gdjs.LoginScreenCode.GDWillyCharacObjects2.length = 0;
gdjs.LoginScreenCode.GDAmielCharacObjects1.length = 0;
gdjs.LoginScreenCode.GDAmielCharacObjects2.length = 0;
gdjs.LoginScreenCode.GDSaveBTNObjects1.length = 0;
gdjs.LoginScreenCode.GDSaveBTNObjects2.length = 0;
gdjs.LoginScreenCode.GDSaveButtonObjects1.length = 0;
gdjs.LoginScreenCode.GDSaveButtonObjects2.length = 0;
gdjs.LoginScreenCode.GDSaveInfoObjects1.length = 0;
gdjs.LoginScreenCode.GDSaveInfoObjects2.length = 0;
gdjs.LoginScreenCode.GDBorderedHudObjects1.length = 0;
gdjs.LoginScreenCode.GDBorderedHudObjects2.length = 0;
gdjs.LoginScreenCode.GDCoinDisplayHARDObjects1.length = 0;
gdjs.LoginScreenCode.GDCoinDisplayHARDObjects2.length = 0;
gdjs.LoginScreenCode.GDTutorialTOFBGObjects1.length = 0;
gdjs.LoginScreenCode.GDTutorialTOFBGObjects2.length = 0;
gdjs.LoginScreenCode.GDCloseTutorialTOFObjects1.length = 0;
gdjs.LoginScreenCode.GDCloseTutorialTOFObjects2.length = 0;
gdjs.LoginScreenCode.GDToFTutorialObjects1.length = 0;
gdjs.LoginScreenCode.GDToFTutorialObjects2.length = 0;
gdjs.LoginScreenCode.GDToFTutorialDescObjects1.length = 0;
gdjs.LoginScreenCode.GDToFTutorialDescObjects2.length = 0;
gdjs.LoginScreenCode.GDVideoTutorialTOFObjects1.length = 0;
gdjs.LoginScreenCode.GDVideoTutorialTOFObjects2.length = 0;
gdjs.LoginScreenCode.GDTutorialMCQBGObjects1.length = 0;
gdjs.LoginScreenCode.GDTutorialMCQBGObjects2.length = 0;
gdjs.LoginScreenCode.GDCloseTutorialMCQObjects1.length = 0;
gdjs.LoginScreenCode.GDCloseTutorialMCQObjects2.length = 0;
gdjs.LoginScreenCode.GDMCQTutorialObjects1.length = 0;
gdjs.LoginScreenCode.GDMCQTutorialObjects2.length = 0;
gdjs.LoginScreenCode.GDMCQTutorialDescObjects1.length = 0;
gdjs.LoginScreenCode.GDMCQTutorialDescObjects2.length = 0;
gdjs.LoginScreenCode.GDVideoTutorialMCQObjects1.length = 0;
gdjs.LoginScreenCode.GDVideoTutorialMCQObjects2.length = 0;
gdjs.LoginScreenCode.GDAboutUsBTNObjects1.length = 0;
gdjs.LoginScreenCode.GDAboutUsBTNObjects2.length = 0;

gdjs.LoginScreenCode.eventsList0(runtimeScene);

return;

}

gdjs['LoginScreenCode'] = gdjs.LoginScreenCode;
