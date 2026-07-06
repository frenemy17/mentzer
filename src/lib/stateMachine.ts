class StateMachine {
  states: Map<string, State> = new Map();
  transitions: Map<string, Transition[]> = new Map();

  addState(state: State) {
    this.states.set(state.id, state);
  }

  addTransition(transition: Transition) {
    if (!this.transitions.has(transition.from)) {
      this.transitions.set(transition.from, []);
    }
    this.transitions.get(transition.from)!.push(transition);
  }

  processEvent(event: Event) {
    // Logic to process events and transition states
  }
}

interface State {
  id: string;
  context: Context;
}

interface Transition {
  from: string;
  to: string;
  event: string;
}

interface Event {
  type: string;
}

interface Context {
  [key: string]: any;
}
