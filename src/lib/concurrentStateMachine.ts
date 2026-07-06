import { StateMachine } from './stateMachine';

class ConcurrentStateMachine {
  stateMachines: StateMachine[] = [];

  addStateMachine(machine: StateMachine) {
    this.stateMachines.push(machine);
  }

  synchronize() {
    // Logic to synchronize state machines
  }
}
