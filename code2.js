gdjs.AboutUsCode = {};
gdjs.AboutUsCode.GDbackgroundObjects1= [];
gdjs.AboutUsCode.GDbackgroundObjects2= [];
gdjs.AboutUsCode.GDBackBTNObjects1= [];
gdjs.AboutUsCode.GDBackBTNObjects2= [];
gdjs.AboutUsCode.GDMaintenanceTextObjects1= [];
gdjs.AboutUsCode.GDMaintenanceTextObjects2= [];
gdjs.AboutUsCode.GDCreditsObjects1= [];
gdjs.AboutUsCode.GDCreditsObjects2= [];
gdjs.AboutUsCode.GDMaskObjects1= [];
gdjs.AboutUsCode.GDMaskObjects2= [];
gdjs.AboutUsCode.GDMariaObjects1= [];
gdjs.AboutUsCode.GDMariaObjects2= [];
gdjs.AboutUsCode.GDChrisObjects1= [];
gdjs.AboutUsCode.GDChrisObjects2= [];
gdjs.AboutUsCode.GDAmielObjects1= [];
gdjs.AboutUsCode.GDAmielObjects2= [];
gdjs.AboutUsCode.GDWillyObjects1= [];
gdjs.AboutUsCode.GDWillyObjects2= [];
gdjs.AboutUsCode.GDUsiObjects1= [];
gdjs.AboutUsCode.GDUsiObjects2= [];
gdjs.AboutUsCode.GDCharacDecoyObjects1= [];
gdjs.AboutUsCode.GDCharacDecoyObjects2= [];
gdjs.AboutUsCode.GDCoinTEXTObjects1= [];
gdjs.AboutUsCode.GDCoinTEXTObjects2= [];
gdjs.AboutUsCode.GDUsernameTextObjects1= [];
gdjs.AboutUsCode.GDUsernameTextObjects2= [];
gdjs.AboutUsCode.GDCoinObjects1= [];
gdjs.AboutUsCode.GDCoinObjects2= [];
gdjs.AboutUsCode.GDUserLabelObjects1= [];
gdjs.AboutUsCode.GDUserLabelObjects2= [];
gdjs.AboutUsCode.GDMariaCharacObjects1= [];
gdjs.AboutUsCode.GDMariaCharacObjects2= [];
gdjs.AboutUsCode.GDChrisCharacObjects1= [];
gdjs.AboutUsCode.GDChrisCharacObjects2= [];
gdjs.AboutUsCode.GDUSICharacObjects1= [];
gdjs.AboutUsCode.GDUSICharacObjects2= [];
gdjs.AboutUsCode.GDWillyCharacObjects1= [];
gdjs.AboutUsCode.GDWillyCharacObjects2= [];
gdjs.AboutUsCode.GDAmielCharacObjects1= [];
gdjs.AboutUsCode.GDAmielCharacObjects2= [];
gdjs.AboutUsCode.GDSaveBTNObjects1= [];
gdjs.AboutUsCode.GDSaveBTNObjects2= [];
gdjs.AboutUsCode.GDSaveButtonObjects1= [];
gdjs.AboutUsCode.GDSaveButtonObjects2= [];
gdjs.AboutUsCode.GDSaveInfoObjects1= [];
gdjs.AboutUsCode.GDSaveInfoObjects2= [];
gdjs.AboutUsCode.GDBorderedHudObjects1= [];
gdjs.AboutUsCode.GDBorderedHudObjects2= [];
gdjs.AboutUsCode.GDCoinDisplayHARDObjects1= [];
gdjs.AboutUsCode.GDCoinDisplayHARDObjects2= [];
gdjs.AboutUsCode.GDTutorialTOFBGObjects1= [];
gdjs.AboutUsCode.GDTutorialTOFBGObjects2= [];
gdjs.AboutUsCode.GDCloseTutorialTOFObjects1= [];
gdjs.AboutUsCode.GDCloseTutorialTOFObjects2= [];
gdjs.AboutUsCode.GDToFTutorialObjects1= [];
gdjs.AboutUsCode.GDToFTutorialObjects2= [];
gdjs.AboutUsCode.GDToFTutorialDescObjects1= [];
gdjs.AboutUsCode.GDToFTutorialDescObjects2= [];
gdjs.AboutUsCode.GDVideoTutorialTOFObjects1= [];
gdjs.AboutUsCode.GDVideoTutorialTOFObjects2= [];
gdjs.AboutUsCode.GDTutorialMCQBGObjects1= [];
gdjs.AboutUsCode.GDTutorialMCQBGObjects2= [];
gdjs.AboutUsCode.GDCloseTutorialMCQObjects1= [];
gdjs.AboutUsCode.GDCloseTutorialMCQObjects2= [];
gdjs.AboutUsCode.GDMCQTutorialObjects1= [];
gdjs.AboutUsCode.GDMCQTutorialObjects2= [];
gdjs.AboutUsCode.GDMCQTutorialDescObjects1= [];
gdjs.AboutUsCode.GDMCQTutorialDescObjects2= [];
gdjs.AboutUsCode.GDVideoTutorialMCQObjects1= [];
gdjs.AboutUsCode.GDVideoTutorialMCQObjects2= [];
gdjs.AboutUsCode.GDAboutUsBTNObjects1= [];
gdjs.AboutUsCode.GDAboutUsBTNObjects2= [];


gdjs.AboutUsCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("BackBTN"), gdjs.AboutUsCode.GDBackBTNObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.AboutUsCode.GDBackBTNObjects1.length;i<l;++i) {
    if ( gdjs.AboutUsCode.GDBackBTNObjects1[i].IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.AboutUsCode.GDBackBTNObjects1[k] = gdjs.AboutUsCode.GDBackBTNObjects1[i];
        ++k;
    }
}
gdjs.AboutUsCode.GDBackBTNObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.popScene(runtimeScene);
}{gdjs.evtTools.sound.playSound(runtimeScene, "BTN_click.mp3", false, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1)), 1);
}{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 8);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23928956);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Credits"), gdjs.AboutUsCode.GDCreditsObjects1);
{for(var i = 0, len = gdjs.AboutUsCode.GDCreditsObjects1.length ;i < len;++i) {
    gdjs.AboutUsCode.GDCreditsObjects1[i].getBehavior("Tween").addObjectPositionYTween2("Credits", -(1856), "linear", 50, false);
}
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("background"), gdjs.AboutUsCode.GDbackgroundObjects1);
{for(var i = 0, len = gdjs.AboutUsCode.GDbackgroundObjects1.length ;i < len;++i) {
    gdjs.AboutUsCode.GDbackgroundObjects1[i].setXOffset(gdjs.AboutUsCode.GDbackgroundObjects1[i].getXOffset() + (20 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.doesSceneExist(runtimeScene, "AboutUs");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23877340);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "Medium-Diff.mp3", 8, true, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1)), 1);
}}

}


};

gdjs.AboutUsCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.AboutUsCode.GDbackgroundObjects1.length = 0;
gdjs.AboutUsCode.GDbackgroundObjects2.length = 0;
gdjs.AboutUsCode.GDBackBTNObjects1.length = 0;
gdjs.AboutUsCode.GDBackBTNObjects2.length = 0;
gdjs.AboutUsCode.GDMaintenanceTextObjects1.length = 0;
gdjs.AboutUsCode.GDMaintenanceTextObjects2.length = 0;
gdjs.AboutUsCode.GDCreditsObjects1.length = 0;
gdjs.AboutUsCode.GDCreditsObjects2.length = 0;
gdjs.AboutUsCode.GDMaskObjects1.length = 0;
gdjs.AboutUsCode.GDMaskObjects2.length = 0;
gdjs.AboutUsCode.GDMariaObjects1.length = 0;
gdjs.AboutUsCode.GDMariaObjects2.length = 0;
gdjs.AboutUsCode.GDChrisObjects1.length = 0;
gdjs.AboutUsCode.GDChrisObjects2.length = 0;
gdjs.AboutUsCode.GDAmielObjects1.length = 0;
gdjs.AboutUsCode.GDAmielObjects2.length = 0;
gdjs.AboutUsCode.GDWillyObjects1.length = 0;
gdjs.AboutUsCode.GDWillyObjects2.length = 0;
gdjs.AboutUsCode.GDUsiObjects1.length = 0;
gdjs.AboutUsCode.GDUsiObjects2.length = 0;
gdjs.AboutUsCode.GDCharacDecoyObjects1.length = 0;
gdjs.AboutUsCode.GDCharacDecoyObjects2.length = 0;
gdjs.AboutUsCode.GDCoinTEXTObjects1.length = 0;
gdjs.AboutUsCode.GDCoinTEXTObjects2.length = 0;
gdjs.AboutUsCode.GDUsernameTextObjects1.length = 0;
gdjs.AboutUsCode.GDUsernameTextObjects2.length = 0;
gdjs.AboutUsCode.GDCoinObjects1.length = 0;
gdjs.AboutUsCode.GDCoinObjects2.length = 0;
gdjs.AboutUsCode.GDUserLabelObjects1.length = 0;
gdjs.AboutUsCode.GDUserLabelObjects2.length = 0;
gdjs.AboutUsCode.GDMariaCharacObjects1.length = 0;
gdjs.AboutUsCode.GDMariaCharacObjects2.length = 0;
gdjs.AboutUsCode.GDChrisCharacObjects1.length = 0;
gdjs.AboutUsCode.GDChrisCharacObjects2.length = 0;
gdjs.AboutUsCode.GDUSICharacObjects1.length = 0;
gdjs.AboutUsCode.GDUSICharacObjects2.length = 0;
gdjs.AboutUsCode.GDWillyCharacObjects1.length = 0;
gdjs.AboutUsCode.GDWillyCharacObjects2.length = 0;
gdjs.AboutUsCode.GDAmielCharacObjects1.length = 0;
gdjs.AboutUsCode.GDAmielCharacObjects2.length = 0;
gdjs.AboutUsCode.GDSaveBTNObjects1.length = 0;
gdjs.AboutUsCode.GDSaveBTNObjects2.length = 0;
gdjs.AboutUsCode.GDSaveButtonObjects1.length = 0;
gdjs.AboutUsCode.GDSaveButtonObjects2.length = 0;
gdjs.AboutUsCode.GDSaveInfoObjects1.length = 0;
gdjs.AboutUsCode.GDSaveInfoObjects2.length = 0;
gdjs.AboutUsCode.GDBorderedHudObjects1.length = 0;
gdjs.AboutUsCode.GDBorderedHudObjects2.length = 0;
gdjs.AboutUsCode.GDCoinDisplayHARDObjects1.length = 0;
gdjs.AboutUsCode.GDCoinDisplayHARDObjects2.length = 0;
gdjs.AboutUsCode.GDTutorialTOFBGObjects1.length = 0;
gdjs.AboutUsCode.GDTutorialTOFBGObjects2.length = 0;
gdjs.AboutUsCode.GDCloseTutorialTOFObjects1.length = 0;
gdjs.AboutUsCode.GDCloseTutorialTOFObjects2.length = 0;
gdjs.AboutUsCode.GDToFTutorialObjects1.length = 0;
gdjs.AboutUsCode.GDToFTutorialObjects2.length = 0;
gdjs.AboutUsCode.GDToFTutorialDescObjects1.length = 0;
gdjs.AboutUsCode.GDToFTutorialDescObjects2.length = 0;
gdjs.AboutUsCode.GDVideoTutorialTOFObjects1.length = 0;
gdjs.AboutUsCode.GDVideoTutorialTOFObjects2.length = 0;
gdjs.AboutUsCode.GDTutorialMCQBGObjects1.length = 0;
gdjs.AboutUsCode.GDTutorialMCQBGObjects2.length = 0;
gdjs.AboutUsCode.GDCloseTutorialMCQObjects1.length = 0;
gdjs.AboutUsCode.GDCloseTutorialMCQObjects2.length = 0;
gdjs.AboutUsCode.GDMCQTutorialObjects1.length = 0;
gdjs.AboutUsCode.GDMCQTutorialObjects2.length = 0;
gdjs.AboutUsCode.GDMCQTutorialDescObjects1.length = 0;
gdjs.AboutUsCode.GDMCQTutorialDescObjects2.length = 0;
gdjs.AboutUsCode.GDVideoTutorialMCQObjects1.length = 0;
gdjs.AboutUsCode.GDVideoTutorialMCQObjects2.length = 0;
gdjs.AboutUsCode.GDAboutUsBTNObjects1.length = 0;
gdjs.AboutUsCode.GDAboutUsBTNObjects2.length = 0;

gdjs.AboutUsCode.eventsList0(runtimeScene);

return;

}

gdjs['AboutUsCode'] = gdjs.AboutUsCode;
