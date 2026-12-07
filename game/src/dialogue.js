// dialogue.js — Mabel's lines, and her memory.
// One clear job: pick what Mabel says next. Her lines change
// with what the player has already done, so she remembers:
// the key she watched you take, the chest she watched you open,
// the lamp she watched you light.

export function mabelLine(state, context) {
  switch (context) {
    case 'greet':
      return 'A dark lighthouse is just a tall house with regrets. Help me light her, would you?';
    case 'took-key':
      return 'The brass key! It opens the sea-chest, if the lock hasn\u2019t rusted shut on us.';
    case 'key-again':
      return 'The hook by the door is empty now \u2014 you\u2019ve got the key. Keep it close.';
    case 'chest-locked':
      return state.hasKey
        ? 'The chest is locked, but you\u2019re holding the key. Click the key in your satchel first, then the chest.'
        : 'Locked tight, and my spare key went missing years ago. There\u2019s a brass one hanging by the door, though.';
    case 'chest-open':
      return 'The oil can! Old Tom left it full. Now the lamp can drink at last.';
    case 'chest-open-again':
      return 'The chest is empty now \u2014 but it gave us the oil, and that\u2019s what matters.';
    case 'lamp-thirsty':
      return state.hasOil
        ? 'The lamp is thirsty. Hold the oil can in your satchel, then click the lamp to pour it in.'
        : 'The great lamp is dark and dry as a bone. She needs oil \u2014 check the sea-chest, if you can open it.';
    case 'lamp-lit':
      return 'There she burns! Look at her go \u2014 the Merriweather will see us all the way home.';
    case 'lamp-lit-again':
      return 'She\u2019s lit, she\u2019s lit! Best light on this coast, and I should know \u2014 I keep her.';
    case 'wrong-item':
      return 'That won\u2019t work there, love. Think about what each thing is for.';
    case 'nothing-selected':
      return 'Pick something from your satchel first \u2014 then click what you want to use it on.';
    default:
      return 'The sea is waiting, and so am I.';
  }
}
