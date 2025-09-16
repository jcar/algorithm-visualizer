export interface Algorithm {
  id: string;
  name: string;
  description: string;
  inputs: string[];
  outputs: string[];
  properties: {
    stable?: boolean;
    in_place?: boolean;
    deterministic?: boolean;
    amortized?: boolean;
    randomized?: boolean;
    requires_sorted_input?: boolean;
    optimal_prefix_code?: boolean;
  };
  complexity: {
    best?: string;
    average?: string;
    worst?: string;
    space?: string;
    time?: string;
    time_per_op?: string;
    avg?: string;
    ops?: string;
    amortized_ops?: string;
    search?: string;
    insert?: string;
    delete?: string;
    push?: string;
    pop?: string;
    heapify?: string;
    build?: string;
    query?: string;
    preprocess?: string;
    lookup?: string;
    per_iter?: string;
    iters?: string;
    expected_time?: string;
    expected_ops?: string;
    insert_search?: string;
    update_query?: string;
    get_put?: string;
  };
  visualization_hints: string[];
  edge_cases: string[];
  tags: string[];
}

export interface Category {
  id: string;
  title: string;
  algorithms: Algorithm[];
}

export interface Syllabus {
  title: string;
  version: string;
  generated_on: string;
  categories: Category[];
}