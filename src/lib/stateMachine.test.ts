import { StateMachine } from './stateMachine';

test('StateMachine should add states and transitions', () => {
  const sm = new StateMachine();
  sm.addState({ id: 'idle', context: {} });
  sm.addTransition({ from: 'idle', to: 'running', event: 'start' });

  expect(sm.states.size).toBe(1);
  expect(sm.transitions.get('idle')?.length).toBe(1);
});
