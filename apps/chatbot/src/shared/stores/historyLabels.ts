/**
 * Rótulo (chave de i18n) de cada action tracked do store: usado no desfazer/refazer do editor
 * e na linha do tempo do replay. Os nomes das actions são contrato com os logs gravados (regra 6).
 */
export const HISTORY_LABELS: Record<string, string> = {
  renameProject: 'chatbot.history.renameProject',
  setAppearance: 'chatbot.history.setAppearance',
  addNode: 'chatbot.history.addNode',
  addConnectedNode: 'chatbot.history.addConnectedNode',
  duplicateNode: 'chatbot.history.duplicateNode',
  pasteNode: 'chatbot.history.pasteNode',
  moveNodes: 'chatbot.history.moveNodes',
  deleteNode: 'chatbot.history.deleteNode',
  setNodeContent: 'chatbot.history.setNodeContent',
  setNodeMedia: 'chatbot.history.setNodeMedia',
  setMediaPosition: 'chatbot.history.setMediaPosition',
  setMessageDelay: 'chatbot.history.setMessageDelay',
  connect: 'chatbot.history.connect',
  disconnect: 'chatbot.history.disconnect',
  setEdgeColor: 'chatbot.history.setEdgeColor',
  addChoice: 'chatbot.history.addChoice',
  renameChoice: 'chatbot.history.renameChoice',
  setChoiceMedia: 'chatbot.history.setChoiceMedia',
  removeChoice: 'chatbot.history.removeChoice',
  setChoiceLink: 'chatbot.history.setChoiceLink',
  addRule: 'chatbot.history.addRule',
  removeRule: 'chatbot.history.removeRule',
  setRuleMatch: 'chatbot.history.setRuleMatch',
  addCondition: 'chatbot.history.addCondition',
  updateCondition: 'chatbot.history.updateCondition',
  removeCondition: 'chatbot.history.removeCondition',
  setAnswerVariable: 'chatbot.history.setAnswerVariable',
  setAssignment: 'chatbot.history.setAssignment',
  setMathOperation: 'chatbot.history.setMathOperation',
  addVariable: 'chatbot.history.addVariable',
  renameVariable: 'chatbot.history.renameVariable',
  setVariableDefault: 'chatbot.history.setVariableDefault',
  deleteVariable: 'chatbot.history.deleteVariable'
};
