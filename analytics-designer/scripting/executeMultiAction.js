function executeMultiAction(MultiAction: MultiAction) : void
{
  var t_successMessage = "Calculation complete.";
  var t_errorMessage = "Error during execution.";
  
  //console.log("Calculating");
  //console.log(MultiAction);
  
  // table.getPlanning().setEnabled(true);
  
  var multiActionResponse = MultiAction.execute();
  
  
  if (multiActionResponse.status === MultiActionExecutionResponseStatus.Success){
  	Application.showMessage(ApplicationMessageType.Success, t_successMessage);
  } else {
  	Application.showMessage(ApplicationMessageType.Error, t_errorMessage);
  }
}
