// Work through these Exercises from Bitovi Academy.
// Disregard the "Verify" sections, as we do not have a testing environment set up yet.

// https://www.bitovi.com/academy/learn-typescript/keyof-typeof.html

export const dinosaurFacts = {
    "t-rex": {
      latinName: "Tyrannosaurus rex",
      nickName: "T-rex",
      habitat: "forest",
      attributes: {
        weight: { amount: 15_500, units: "lbs" },
        height: { amount: 12, units: "ft" },
        length: { amount: 40, units: "ft" },
      },
    },
    velociraptor: {
      latinName: "velociraptor",
      nickName: "raptor",
      habitat: "desert",
      attributes: {
        weight: { amount: 100, units: "lbs" },
        height: { amount: 1.6, units: "ft" },
        length: { amount: 6, units: "ft" },
      },
    },
  };

  type DinosaurFacts = typeof dinosaurFacts;
  type Dinosaur = keyof DinosaurFacts;

  export const getDinoFact = (
    facts: DinosaurFacts,
    dino: Dinosaur
  ): DinosaurFacts[Dinosaur] => {
    return facts[dino];
  };


  export enum Colors {
    red = "0xFF0000",
    green = "0x00FF00",
    blue = "0x0000FF",
  }

  type ColorNames = keyof typeof Colors;

  export const getColorValue = (color: ColorNames): any => {
    return Colors[color];
  };


// https://www.bitovi.com/academy/learn-typescript/generics.html

export function returnLast<T>(array: T[]): T {
  return array[array.length - 1];
}


interface Comparison<T> {
  (v1: T, v2: T): number;
}

class TreeNode<T> {
  value: T;
  compare: Comparison<T>;
  left?: TreeNode<T>;
  right?: TreeNode<T>;

  constructor(val: T, compare: Comparison<T>) {
    this.value = val;
    this.compare = compare;
  }

  add(val: T) {
    if (this.compare(this.value, val) >= 0) {
      if (this.left == null) {
        this.left = new TreeNode(val, this.compare);
      } else {
        this.left.add(val);
      }
    } else {
      if (this.right == null) {
        this.right = new TreeNode(val, this.compare);
      } else {
        this.right.add(val);
      }
    }
  }
}

export default TreeNode;


// https://www.bitovi.com/academy/learn-typescript/utility-types.html

type Person1 = {
  role: "developer";
  email?: string;
  id: number;
  firstName: string;
  lastName: string;
  team: "React" | "Angular" | "backend";
};

export type UpdateablePerson = Partial<Person1>;
export type FullyDefinedPerson = Required<Person1>;
export type NonEditablePerson = Readonly<Person1>;


export type Person2 =
  | {
      role: "developer";
      email: string;
      id: number;
      firstName: string;
      lastName: string;
      team: "React" | "Angular" | "backend";
    }
  | {
      role: "user";
      email: string;
      id: number;
      firstName: string;
      lastName: string;
      isVerified: boolean;
    };

export type PersonMap = Record<Person2["id"], Person2>;


type Person3 =
  | {
      role: "developer";
      email: string;
      id: number;
      firstName: string;
      lastName: string;
      team: "React" | "Angular" | "backend";
    }
  | {
      role: "user";
      email: string;
      id: number;
      firstName: string;
      lastName: string;
      isVerified: boolean;
    };

type Developer = Extract<Person3, { role: "developer" }>;
export interface FrontendDeveloper extends Developer {
  team: Exclude<Developer["team"], "backend">;
}

type Person =
  | {
      role: "developer";
      email: string;
      id: number;
      firstName: string;
      lastName: string;
      team: "React" | "Angular" | "backend";
    }
  | {
      role: "user";
      email: string;
      id: number;
      firstName: string;
      lastName: string;
      isVerified: boolean;
    };

type Developer1 = Extract<Person, { role: "developer" }>;

interface FrontendDeveloper2 extends Developer1 {
  team: Exclude<Developer["team"], "backend">;
}

export interface AdminDeveloper extends Omit<FrontendDeveloper2, "role"> {
  permissions: string[],
}


// https://www.bitovi.com/academy/advanced-typescript/generics-with-constraints.html

/**
 * Exercise 1
 *
 * Update the `Keys` type to act as a type alias for `keyof`. With this type,
 * we don’t want to allow `string`s, `number`s and `boolean`s to be passed
 * into the `Keys` type  (`Keys<string>`, `Keys<number>`, etc. should not be allowed). So that given
 * the following types...
 *
 * ```ts
 * type LeafStarterPokemon = {
 *  bulbasaur: PokedexEntry;
 *  ivysaur: PokedexEntry;
 *  venusauar: PokedexEntry;
 * };
 *
 * type LeafKeys = Keys<LeafStarters> // 'bulbasaur' | 'ivysaur' | 'venusauar'
 * ```
 *
 * and
 *
 * ```ts
 * type FireStarterPokemon = {
 *  charmander: PokedexEntry;
 *  charmeleon: PokedexEntry;
 *  charizard: PokedexEntry;
 * };
 *
 * type FireKeys = Keys<FireStarterPokemon> // 'charmander' | 'charmeleon' | 'charizard'
 * ```
 *
 * and
 *
 * ```ts
 * const randomAttacks = {quickAttack: {}, thunder: {}};
 *
 * type RandomAttacks = Keys<typeof randomAttacks>; // 'quickAttack' | 'thunder'
 * ```
 *
 * > **Note:** The above are examples of its use. The `Key` type should work for any similiarly structured type
 *
 * Hint: `keyof` should mainly be used on `object`s is there a way we can incorporate that into the type.
 *
 * > Be sure to check your answers to `1a` **Before** continuing on to Exercise 1b
 */

export type Keys<T> = keyof T;

/* Exercise 2
 *
 * Now that we have a `Keys` type let’s put it to work. Below is a function called `getStarterPokemonInfomation` that
 * takes two generics. We would like to be able to pass in any of our three starters objects and a starter’s name to get the
 * data for that pokemon. Update the generics definition in the function to allow for this to happen.
 *
 * > **Before you Start**
 * > Don’t worry about adding a return type to the function, focus only on the definition of the generics
 *
 * ```ts
 * type FireStarterPokemon = {
 *  charmander: PokedexEntry;
 *  charmeleon: PokedexEntry;
 *  charizard: PokedexEntry;
 * };
 *
 * const fireStarters: FireStarterPokemon = {
 *  charmander: 'From the time it is born, a flame burns at the tip of its tail. Its life would end if the flame were to go out',
 *  charmeleon: 'Charmeleon, the Flame Pokémon and the evolved form of Charmander. Charmeleon knocks down opponents with its tail, then defeats them using razor-sharp claws.',
 *  charizard: 'Its wings can carry this POKéMON close to an altitude of 4,600 feet. It blows out fire at very high temperatures.',
 * }
 *
 * const entry = getStarterPokemonInfomation(fireStarters, 'charizard')
 * console.log(entry) // 'Its wings can carry this POKéMON close to an altitude of 4,600 feet. It blows out fire at very high temperatures.'
 * ```
 *
 * Hint: our `Keys` type has a constraint to be satisfied, we need to make sure anything passed into `Keys` satisfies those constraints as well...
 */

export function getStarterPokemonInfomation<Starters, Name extends Keys<Starters>>(
  starter: Starters,
  name: Name
) {
  return starter[name];
}

// https://www.bitovi.com/academy/advanced-typescript/mapped-types.html

/**
 * Exercise 1
 * Below is a generic type called `To<T,K>` that is currently set to `any`. Update the type to change all of the properties
 * on `T` **to** whatever is passed into `K`. Take the following `ToNumber` type for example, it serves as an alias for `To` where
 * `K` is `number`.
 *
 * ```ts
 * type ToNumber<T> = To<T, number>;
 * type Numberfied = ToNumber<{level: string; age: string;}> // {level: number; age: number}
 * ```
 */

type To<T, K> = {
  [P in keyof T]: K;
};

/**
 * Exercise 2:
 *
 * Let’s recreate the `Pick` utility type. `_Pick` should take two generics, some object `T` and a string literal union that is
 * some subset of keys from `T` as `K`.
 *
 * ```ts
 * type _Pick<T, K> = any; // TODO
 *
 * type Picked = _Pick<{ name: string; age: number }, "age">; // {age: number}
 * ```
 *
 * > Hint:
 * > You may need to update the definition of `K` to get this type to work properly
 */

export type _Pick<T, K extends keyof T> = {
  [P in K]: T[P];
};

// https://www.bitovi.com/academy/advanced-typescript/conditional-types.html

/**
 * Exercise 1
 *
 * We used exclude in one of the examples in the content of this section.
 * Let’s take a moment to create the type ourselves. Exlude takes two generics
 * `T` and `U` and removes the memebers in `U` from `T`.
 *
 * ```ts
 * type WildPokemonBattle = {
 *   battleType: "wild-pokemon-battle";
 *   challengingPokemon: string;
 * };
 *
 * type WildPokemonBattleNoBattleType = _Exclude<keyof WildPokemonBattle, "battleType">; // "challengingPokemon"
 * ```
 */
type _Exclude<T, U> = T extends U ? never : T;


/**
 Exercise 2
 *
 * Let’s build out an example similar to `ArrayElement` provided by the TypeScript documentation (No cheating by looking it up!)
 *
 * `Flatten` should create a new type that unnests arrays by one level.
 *
 * ```ts
 * type FlattenedStringArray = Flatten<string[]> // string
 * type FlatString = Flatten<string> // string
 *
 * type NestedNumberArray = Flatten<Array<Array<number>>> // number []
 * ```
 */

type Flatten<T> = T extends Array<infer R> ? R : T;

type FlattenedStringArray = Flatten<string[]>; // string
type FlatString = Flatten<string>; // string
type NestedNumberArray = Flatten<Array<Array<number>>>; // number []
