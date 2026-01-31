# ALU Regex Data Extraction

A small Node.js project that demonstrates simple data extraction (emails, URLs, phone numbers, and credit cards) using regular expressions.

## Table of Contents
- [Overview](#overview)
- [Requirements](#requirements)
- [Install](#install)
- [Usage](#usage)
- [Input / Output](#input--output)
- [File Structure](#file-structure)
- [Examples](#examples)

## Overview

This project demonstrates how to extract structured data from raw text using regular expressions (regex) while applying basic security validation.

## Requirements

- Node.js 14+ (or any modern Node.js runtime)

## Install

No install is required beyond having Node.js. Clone the repo and run the script with Node.

Install the optional helper package with(do this when an error occurs while running, if not then you're good to go):

`npm install filesystem`

## Usage

Run the extractor with:

`node src/index.js`

The extracted data will be printed to the console and saved to [data/sample_output.json](data/sample_output.json)

## Input / Output

- Example input: [data/sample_input.txt](data/sample_input.txt)
- Example output: [data/sample_output.json](data/sample_output.json)

## File Structure

- `src/index.js` - runner script that ties the extractor together
- `src/patterns.js` - regex patterns used for extraction
- `src/validator.js` - small helpers/validators
- `data/sample_input.txt` - sample text to test extraction
- `data/sample_output.json` - example expected output

## Examples

A quick example using the included sample input should produce output similar to the example output file linked above.

