-- Flyway Migration V3: Enhance Schema, Indexes, Foreign Keys & Constraints

-- Update problems table columns for Phase 1 requirements
ALTER TABLE problems ADD COLUMN IF NOT EXISTS input_format TEXT;
ALTER TABLE problems ADD COLUMN IF NOT EXISTS output_format TEXT;
ALTER TABLE problems ADD COLUMN IF NOT EXISTS constraints TEXT;
ALTER TABLE problems ADD COLUMN IF NOT EXISTS sample_input TEXT;
ALTER TABLE problems ADD COLUMN IF NOT EXISTS sample_output TEXT;
ALTER TABLE problems ADD COLUMN IF NOT EXISTS created_by VARCHAR(100) DEFAULT 'system';
ALTER TABLE problems ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE problems ADD COLUMN IF NOT EXISTS version BIGINT DEFAULT 0;

-- Update users table for Phase 1 optimistic locking
ALTER TABLE users ADD COLUMN IF NOT EXISTS version BIGINT DEFAULT 0;

-- Update test_cases table columns
ALTER TABLE test_cases ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE test_cases ADD COLUMN IF NOT EXISTS hidden BOOLEAN DEFAULT FALSE;

-- Update submissions table columns
ALTER TABLE submissions ADD COLUMN IF NOT EXISTS compilation_error TEXT;

-- Update submission_results table columns
ALTER TABLE submission_results ADD COLUMN IF NOT EXISTS expected_output TEXT;
ALTER TABLE submission_results ADD COLUMN IF NOT EXISTS memory_used INT DEFAULT 0;

-- Update leaderboard_entries table columns
ALTER TABLE leaderboard_entries ADD COLUMN IF NOT EXISTS total_score INT DEFAULT 0;
ALTER TABLE leaderboard_entries ADD COLUMN IF NOT EXISTS last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

-- Create Indexes for High Performance Querying
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_problems_slug ON problems(slug);
CREATE INDEX IF NOT EXISTS idx_problems_difficulty ON problems(difficulty);
CREATE INDEX IF NOT EXISTS idx_submissions_user_id ON submissions(user_id);
CREATE INDEX IF NOT EXISTS idx_submissions_problem_id ON submissions(problem_id);
CREATE INDEX IF NOT EXISTS idx_submissions_status ON submissions(status);
CREATE INDEX IF NOT EXISTS idx_submission_results_submission_id ON submission_results(submission_id);
CREATE INDEX IF NOT EXISTS idx_test_cases_problem_id ON test_cases(problem_id);
CREATE INDEX IF NOT EXISTS idx_leaderboard_user_score ON leaderboard_entries(total_score DESC, solved_count DESC);
